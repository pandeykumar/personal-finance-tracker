import express from 'express';
import db from '../models/database.js';

const router = express.Router();

// GET /api/stats/summary - Get summary statistics
router.get('/summary', (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;

    let query = `
      SELECT
        type,
        SUM(amount) as total,
        COUNT(*) as count
      FROM transactions
      WHERE 1=1
    `;
    const params = [];

    if (startDate) {
      query += ' AND date >= ?';
      params.push(startDate);
    }

    if (endDate) {
      query += ' AND date <= ?';
      params.push(endDate);
    }

    query += ' GROUP BY type';

    const results = db.prepare(query).all(...params);

    // Transform results into a more usable format
    const summary = {
      totalIncome: 0,
      totalExpenses: 0,
      netIncome: 0,
      transactionCount: 0,
      incomeCount: 0,
      expenseCount: 0
    };

    results.forEach(row => {
      if (row.type === 'income') {
        summary.totalIncome = row.total || 0;
        summary.incomeCount = row.count || 0;
      } else if (row.type === 'expense') {
        summary.totalExpenses = row.total || 0;
        summary.expenseCount = row.count || 0;
      }
    });

    summary.netIncome = summary.totalIncome - summary.totalExpenses;
    summary.transactionCount = summary.incomeCount + summary.expenseCount;

    res.json(summary);
  } catch (error) {
    next(error);
  }
});

// GET /api/stats/by-category - Get statistics grouped by category
router.get('/by-category', (req, res, next) => {
  try {
    const { startDate, endDate, type } = req.query;

    let query = `
      SELECT
        c.id as category_id,
        c.name as category_name,
        c.color,
        c.icon,
        t.type,
        SUM(t.amount) as total,
        COUNT(*) as count
      FROM transactions t
      JOIN categories c ON t.category_id = c.id
      WHERE 1=1
    `;
    const params = [];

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

    query += ' GROUP BY c.id, c.name, c.color, c.icon, t.type';
    query += ' ORDER BY total DESC';

    const results = db.prepare(query).all(...params);

    // Calculate total for percentage
    const grandTotal = results.reduce((sum, row) => sum + (row.total || 0), 0);

    // Add percentage to each category
    const categoriesWithPercentage = results.map(row => ({
      categoryId: row.category_id,
      categoryName: row.category_name,
      color: row.color,
      icon: row.icon,
      type: row.type,
      total: row.total || 0,
      count: row.count || 0,
      percentage: grandTotal > 0 ? ((row.total || 0) / grandTotal) * 100 : 0
    }));

    res.json(categoriesWithPercentage);
  } catch (error) {
    next(error);
  }
});

// GET /api/stats/trends - Get monthly trends
router.get('/trends', (req, res, next) => {
  try {
    const { months = 6 } = req.query;

    // Calculate start date (N months ago)
    const monthsAgo = parseInt(months);
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - monthsAgo);
    const startDateStr = startDate.toISOString().split('T')[0];

    const query = `
      SELECT
        strftime('%Y-%m', date) as month,
        type,
        SUM(amount) as total
      FROM transactions
      WHERE date >= ?
      GROUP BY month, type
      ORDER BY month ASC
    `;

    const results = db.prepare(query).all(startDateStr);

    // Transform into monthly format with both income and expense
    const monthsMap = new Map();

    results.forEach(row => {
      if (!monthsMap.has(row.month)) {
        monthsMap.set(row.month, {
          month: row.month,
          income: 0,
          expenses: 0,
          net: 0
        });
      }

      const monthData = monthsMap.get(row.month);
      if (row.type === 'income') {
        monthData.income = row.total || 0;
      } else if (row.type === 'expense') {
        monthData.expenses = row.total || 0;
      }
      monthData.net = monthData.income - monthData.expenses;
    });

    // Convert map to array and ensure all months are represented
    const trends = [];
    for (let i = monthsAgo - 1; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const monthKey = date.toISOString().slice(0, 7); // YYYY-MM format

      if (monthsMap.has(monthKey)) {
        trends.push(monthsMap.get(monthKey));
      } else {
        trends.push({
          month: monthKey,
          income: 0,
          expenses: 0,
          net: 0
        });
      }
    }

    res.json(trends);
  } catch (error) {
    next(error);
  }
});

// GET /api/stats/recent - Recent activity summary
router.get('/recent', (req, res, next) => {
  try {
    const { days = 30 } = req.query;

    const daysAgo = parseInt(days);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - daysAgo);
    const startDateStr = startDate.toISOString().split('T')[0];

    const query = `
      SELECT
        type,
        SUM(amount) as total,
        COUNT(*) as count
      FROM transactions
      WHERE date >= ?
      GROUP BY type
    `;

    const results = db.prepare(query).all(startDateStr);

    const summary = {
      period: `Last ${days} days`,
      startDate: startDateStr,
      endDate: new Date().toISOString().split('T')[0],
      totalIncome: 0,
      totalExpenses: 0,
      netIncome: 0,
      transactionCount: 0
    };

    results.forEach(row => {
      if (row.type === 'income') {
        summary.totalIncome = row.total || 0;
      } else if (row.type === 'expense') {
        summary.totalExpenses = row.total || 0;
      }
      summary.transactionCount += row.count || 0;
    });

    summary.netIncome = summary.totalIncome - summary.totalExpenses;

    res.json(summary);
  } catch (error) {
    next(error);
  }
});

export default router;
