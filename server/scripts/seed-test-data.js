import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, '../data/finance.db');
const db = new Database(dbPath);

// Categories for reference
const categories = db.prepare('SELECT * FROM categories').all();

const getRandomCategory = (type) => {
  const filtered = categories.filter(c => c.type === type);
  return filtered[Math.floor(Math.random() * filtered.length)];
};

const getRandomAmount = (min, max) => {
  return (Math.random() * (max - min) + min).toFixed(2);
};

const getRandomDate = (monthsBack) => {
  const date = new Date();
  date.setMonth(date.getMonth() - Math.floor(Math.random() * monthsBack));
  date.setDate(Math.floor(Math.random() * 28) + 1);
  return date.toISOString().split('T')[0];
};

const descriptions = {
  income: [
    'Monthly salary payment',
    'Freelance project payment',
    'Consulting work',
    'Side gig income',
    'Bonus payment',
    'Dividend income',
  ],
  expense: [
    'Weekly groceries',
    'Gas station fill-up',
    'Restaurant dinner',
    'Coffee shop',
    'Online shopping',
    'Movie tickets',
    'Gym membership',
    'Utility bill',
    'Internet bill',
    'Phone bill',
    'Car maintenance',
    'Pharmacy',
    'Haircut',
    'Books and magazines',
    'Streaming subscription',
  ],
};

const getRandomDescription = (type) => {
  const list = descriptions[type];
  return list[Math.floor(Math.random() * list.length)];
};

console.log('🌱 Seeding test data...');

const insert = db.prepare(`
  INSERT INTO transactions (type, amount, category_id, description, date)
  VALUES (?, ?, ?, ?, ?)
`);

const insertMany = db.transaction((transactions) => {
  for (const t of transactions) {
    insert.run(t.type, t.amount, t.category_id, t.description, t.date);
  }
});

// Generate 120 transactions
const transactions = [];

// Add income transactions (20% of total)
for (let i = 0; i < 24; i++) {
  const category = getRandomCategory('income');
  transactions.push({
    type: 'income',
    amount: getRandomAmount(1000, 8000),
    category_id: category.id,
    description: getRandomDescription('income'),
    date: getRandomDate(12),
  });
}

// Add expense transactions (80% of total)
for (let i = 0; i < 96; i++) {
  const category = getRandomCategory('expense');
  transactions.push({
    type: 'expense',
    amount: getRandomAmount(5, 500),
    category_id: category.id,
    description: getRandomDescription('expense'),
    date: getRandomDate(12),
  });
}

insertMany(transactions);

console.log(`✅ Successfully added ${transactions.length} test transactions!`);

const stats = db.prepare(`
  SELECT
    COUNT(*) as total,
    SUM(CASE WHEN type = 'income' THEN 1 ELSE 0 END) as income,
    SUM(CASE WHEN type = 'expense' THEN 1 ELSE 0 END) as expense
  FROM transactions
`).get();

console.log(`📊 Total transactions: ${stats.total}`);
console.log(`💰 Income transactions: ${stats.income}`);
console.log(`💸 Expense transactions: ${stats.expense}`);

db.close();
