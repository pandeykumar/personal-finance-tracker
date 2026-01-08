import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import './models/database.js';

// Import routes
import categoriesRoutes from './routes/categories.js';
import transactionsRoutes from './routes/transactions.js';
import statsRoutes from './routes/stats.js';

// Import middleware
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Finance Tracker API is running' });
});

// API info endpoint
app.get('/api', (req, res) => {
  res.json({
    message: 'Finance Tracker API v1.0',
    endpoints: {
      categories: '/api/categories',
      transactions: '/api/transactions',
      stats: '/api/stats'
    }
  });
});

// API routes
app.use('/api/categories', categoriesRoutes);
app.use('/api/transactions', transactionsRoutes);
app.use('/api/stats', statsRoutes);

// Error handling middleware (must be after all routes)
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Finance Tracker API ready`);
});
