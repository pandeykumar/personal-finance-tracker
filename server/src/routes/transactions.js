import express from 'express';
import db from '../models/database.js';
import { validateTransaction, validateId, validateTransactionFilters } from '../middleware/validation.js';
import { AppError } from '../middleware/errorHandler.js';

const router = express.Router();

// GET /api/transactions - Get all transactions with filtering
router.get('/', validateTransactionFilters, (req, res, next) => {
  try {
    const { startDate, endDate, type, categoryId, limit = 100, offset = 0 } = req.query;

    let query = `
      SELECT
        t.*,
        c.name as category_name,
        c.color as category_color,
        c.icon as category_icon
      FROM transactions t
      JOIN categories c ON t.category_id = c.id
      WHERE 1=1
    `;
    const params = [];

    // Apply filters
    if (startDate) {
      query += ' AND t.date >= ?';
      params.push(startDate);
    }

    if (endDate) {
      query += ' AND t.date <= ?';
      params.push(endDate);
    }

    if (type) {
      query += ' AND t.type = ?';
      params.push(type);
    }

    if (categoryId) {
      query += ' AND t.category_id = ?';
      params.push(categoryId);
    }

    // Order by date descending (most recent first)
    query += ' ORDER BY t.date DESC, t.created_at DESC';

    // Apply pagination
    query += ' LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const transactions = db.prepare(query).all(...params);

    // Get total count for pagination
    let countQuery = 'SELECT COUNT(*) as total FROM transactions WHERE 1=1';
    const countParams = [];

    if (startDate) {
      countQuery += ' AND date >= ?';
      countParams.push(startDate);
    }

    if (endDate) {
      countQuery += ' AND date <= ?';
      countParams.push(endDate);
    }

    if (type) {
      countQuery += ' AND type = ?';
      countParams.push(type);
    }

    if (categoryId) {
      countQuery += ' AND category_id = ?';
      countParams.push(categoryId);
    }

    const { total } = db.prepare(countQuery).get(...countParams);

    res.json({
      transactions,
      pagination: {
        total,
        limit: parseInt(limit),
        offset: parseInt(offset),
        hasMore: parseInt(offset) + transactions.length < total
      }
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/transactions/:id - Get single transaction
router.get('/:id', validateId, (req, res, next) => {
  try {
    const { id } = req.params;

    const transaction = db.prepare(`
      SELECT
        t.*,
        c.name as category_name,
        c.color as category_color,
        c.icon as category_icon
      FROM transactions t
      JOIN categories c ON t.category_id = c.id
      WHERE t.id = ?
    `).get(id);

    if (!transaction) {
      throw new AppError('Transaction not found', 404);
    }

    res.json(transaction);
  } catch (error) {
    next(error);
  }
});

// POST /api/transactions - Create new transaction
router.post('/', validateTransaction, (req, res, next) => {
  try {
    const { type, amount, categoryId, description, date } = req.body;

    // Verify category exists and type matches
    const category = db.prepare('SELECT * FROM categories WHERE id = ?').get(categoryId);
    if (!category) {
      throw new AppError('Category not found', 404);
    }

    if (category.type !== type) {
      throw new AppError(
        `Category "${category.name}" is for ${category.type}, but transaction type is ${type}`,
        400
      );
    }

    const result = db.prepare(`
      INSERT INTO transactions (type, amount, category_id, description, date)
      VALUES (?, ?, ?, ?, ?)
    `).run(type, amount, categoryId, description || null, date);

    const newTransaction = db.prepare(`
      SELECT
        t.*,
        c.name as category_name,
        c.color as category_color,
        c.icon as category_icon
      FROM transactions t
      JOIN categories c ON t.category_id = c.id
      WHERE t.id = ?
    `).get(result.lastInsertRowid);

    res.status(201).json(newTransaction);
  } catch (error) {
    next(error);
  }
});

// PUT /api/transactions/:id - Update transaction
router.put('/:id', validateId, validateTransaction, (req, res, next) => {
  try {
    const { id } = req.params;
    const { type, amount, categoryId, description, date } = req.body;

    // Check if transaction exists
    const existing = db.prepare('SELECT * FROM transactions WHERE id = ?').get(id);
    if (!existing) {
      throw new AppError('Transaction not found', 404);
    }

    // Verify category exists and type matches
    const category = db.prepare('SELECT * FROM categories WHERE id = ?').get(categoryId);
    if (!category) {
      throw new AppError('Category not found', 404);
    }

    if (category.type !== type) {
      throw new AppError(
        `Category "${category.name}" is for ${category.type}, but transaction type is ${type}`,
        400
      );
    }

    db.prepare(`
      UPDATE transactions
      SET type = ?, amount = ?, category_id = ?, description = ?, date = ?,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(type, amount, categoryId, description || null, date, id);

    const updated = db.prepare(`
      SELECT
        t.*,
        c.name as category_name,
        c.color as category_color,
        c.icon as category_icon
      FROM transactions t
      JOIN categories c ON t.category_id = c.id
      WHERE t.id = ?
    `).get(id);

    res.json(updated);
  } catch (error) {
    next(error);
  }
});

// DELETE /api/transactions/:id - Delete transaction
router.delete('/:id', validateId, (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if transaction exists
    const transaction = db.prepare('SELECT * FROM transactions WHERE id = ?').get(id);
    if (!transaction) {
      throw new AppError('Transaction not found', 404);
    }

    db.prepare('DELETE FROM transactions WHERE id = ?').run(id);
    res.json({ message: 'Transaction deleted successfully', id: parseInt(id) });
  } catch (error) {
    next(error);
  }
});

export default router;
