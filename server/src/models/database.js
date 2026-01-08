import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Database path from environment or default
const dbPath = process.env.DATABASE_PATH || path.join(__dirname, '../../data/finance.db');

// Ensure data directory exists
const dataDir = path.dirname(dbPath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize database
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Initialize schema
function initializeDatabase() {
  // Create categories table
  db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      type TEXT NOT NULL CHECK(type IN ('income', 'expense')),
      color TEXT NOT NULL,
      icon TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create transactions table
  db.exec(`
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL CHECK(type IN ('income', 'expense')),
      amount REAL NOT NULL CHECK(amount > 0),
      category_id INTEGER NOT NULL,
      description TEXT,
      date DATE NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (category_id) REFERENCES categories(id)
    )
  `);

  // Create indexes for better query performance
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(date);
    CREATE INDEX IF NOT EXISTS idx_transactions_category ON transactions(category_id);
    CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(type);
    CREATE INDEX IF NOT EXISTS idx_transactions_date_type ON transactions(date, type);
  `);

  // Seed default categories if table is empty
  const count = db.prepare('SELECT COUNT(*) as count FROM categories').get();
  if (count.count === 0) {
    seedDefaultCategories();
  }

  console.log('✅ Database initialized successfully');
}

// Seed default categories
function seedDefaultCategories() {
  const defaultCategories = [
    // Income categories
    { name: 'Salary', type: 'income', color: '#10B981', icon: 'DollarSign' },
    { name: 'Freelance', type: 'income', color: '#34D399', icon: 'Briefcase' },
    { name: 'Investments', type: 'income', color: '#6EE7B7', icon: 'TrendingUp' },
    { name: 'Other Income', type: 'income', color: '#A7F3D0', icon: 'PlusCircle' },

    // Expense categories
    { name: 'Groceries', type: 'expense', color: '#EF4444', icon: 'ShoppingCart' },
    { name: 'Dining Out', type: 'expense', color: '#F87171', icon: 'Coffee' },
    { name: 'Transportation', type: 'expense', color: '#3B82F6', icon: 'Car' },
    { name: 'Housing', type: 'expense', color: '#8B5CF6', icon: 'Home' },
    { name: 'Utilities', type: 'expense', color: '#EC4899', icon: 'Zap' },
    { name: 'Entertainment', type: 'expense', color: '#F59E0B', icon: 'Film' },
    { name: 'Shopping', type: 'expense', color: '#14B8A6', icon: 'ShoppingBag' },
    { name: 'Healthcare', type: 'expense', color: '#06B6D4', icon: 'Heart' },
    { name: 'Other Expenses', type: 'expense', color: '#6B7280', icon: 'MoreHorizontal' }
  ];

  const insert = db.prepare(`
    INSERT INTO categories (name, type, color, icon)
    VALUES (@name, @type, @color, @icon)
  `);

  const insertMany = db.transaction((categories) => {
    for (const category of categories) {
      insert.run(category);
    }
  });

  insertMany(defaultCategories);
  console.log('✅ Default categories seeded');
}

// Initialize database on load
initializeDatabase();

// Export database instance and helper functions
export default db;
export { initializeDatabase };
