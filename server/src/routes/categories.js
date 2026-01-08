import express from 'express';
import db from '../models/database.js';
import { validateCategory, validateId } from '../middleware/validation.js';
import { AppError } from '../middleware/errorHandler.js';

const router = express.Router();

// GET /api/categories - Get all categories
router.get('/', (req, res, next) => {
  try {
    const { type } = req.query;

    let query = 'SELECT * FROM categories';
    const params = [];

    if (type) {
      query += ' WHERE type = ?';
      params.push(type);
    }

    query += ' ORDER BY type, name';

    const categories = db.prepare(query).all(...params);
    res.json(categories);
  } catch (error) {
    next(error);
  }
});

// GET /api/categories/:id - Get single category
router.get('/:id', validateId, (req, res, next) => {
  try {
    const { id } = req.params;
    const category = db.prepare('SELECT * FROM categories WHERE id = ?').get(id);

    if (!category) {
      throw new AppError('Category not found', 404);
    }

    res.json(category);
  } catch (error) {
    next(error);
  }
});

// POST /api/categories - Create new category
router.post('/', validateCategory, (req, res, next) => {
  try {
    const { name, type, color, icon } = req.body;

    const result = db.prepare(`
      INSERT INTO categories (name, type, color, icon)
      VALUES (?, ?, ?, ?)
    `).run(name, type, color, icon || null);

    const newCategory = db.prepare('SELECT * FROM categories WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(newCategory);
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      next(new AppError('Category name already exists', 400));
    } else {
      next(error);
    }
  }
});

// PUT /api/categories/:id - Update category
router.put('/:id', validateId, validateCategory, (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, type, color, icon } = req.body;

    // Check if category exists
    const existing = db.prepare('SELECT * FROM categories WHERE id = ?').get(id);
    if (!existing) {
      throw new AppError('Category not found', 404);
    }

    db.prepare(`
      UPDATE categories
      SET name = ?, type = ?, color = ?, icon = ?
      WHERE id = ?
    `).run(name, type, color, icon || null, id);

    const updated = db.prepare('SELECT * FROM categories WHERE id = ?').get(id);
    res.json(updated);
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      next(new AppError('Category name already exists', 400));
    } else {
      next(error);
    }
  }
});

// DELETE /api/categories/:id - Delete category
router.delete('/:id', validateId, (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if category exists
    const category = db.prepare('SELECT * FROM categories WHERE id = ?').get(id);
    if (!category) {
      throw new AppError('Category not found', 404);
    }

    // Check if category has transactions
    const transactionCount = db.prepare(
      'SELECT COUNT(*) as count FROM transactions WHERE category_id = ?'
    ).get(id);

    if (transactionCount.count > 0) {
      throw new AppError(
        `Cannot delete category with ${transactionCount.count} transaction(s). Please reassign or delete those transactions first.`,
        400
      );
    }

    db.prepare('DELETE FROM categories WHERE id = ?').run(id);
    res.json({ message: 'Category deleted successfully', id: parseInt(id) });
  } catch (error) {
    next(error);
  }
});

export default router;
