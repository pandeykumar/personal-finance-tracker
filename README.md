# Personal Finance Tracker

A modern, beautiful personal finance tracker web application built with React and Node.js. Track your income and expenses with stunning visualizations and a delightful user experience.

![Finance Tracker](https://img.shields.io/badge/status-production-green)
![React](https://img.shields.io/badge/React-18-blue)
![Node.js](https://img.shields.io/badge/Node.js-20+-green)
![License](https://img.shields.io/badge/license-MIT-blue)

## ✨ Features

### Core Functionality
- 📊 **Dashboard** - Beautiful overview with real-time statistics
- 💰 **Transaction Management** - Full CRUD operations for income and expenses
- 🏷️ **Category System** - Customizable categories with colors and icons
- 📈 **Rich Visualizations** - Pie charts, bar charts, trend lines, and more
- 🔍 **Advanced Filtering** - Filter transactions by date, type, and category

### User Experience
- 🎨 **Modern UI** - Clean design inspired by Notion and Mint
- ⚡ **Fast & Responsive** - Optimistic updates and smooth animations
- ⌨️ **Keyboard Shortcuts** - Power user features (Ctrl+N for new transaction)
- 🔔 **Toast Notifications** - Clear feedback on all actions
- 💀 **Loading Skeletons** - Beautiful loading states instead of spinners
- 📱 **Mobile Responsive** - Works perfectly on all devices

### Technical Highlights
- ⚛️ **React Query** - Intelligent caching and optimistic updates
- 🎯 **Form Validation** - Zod schema validation with react-hook-form
- 🗄️ **SQLite Database** - Fast, reliable local storage
- 🎭 **Custom Animations** - Smooth transitions and micro-interactions
- 🎨 **Tailwind CSS** - Utility-first styling with custom theme

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ installed
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project**
```bash
cd project1
```

2. **Install dependencies**
```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

3. **Start the application**
```bash
# From the project root, run both servers:
cd ..
npm run dev
```

This will start:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## 📁 Project Structure

```
project1/
├── client/                     # React frontend (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/        # Reusable UI components
│   │   │   ├── dashboard/     # Dashboard and charts
│   │   │   ├── transactions/  # Transaction components
│   │   │   ├── categories/    # Category management
│   │   │   └── layout/        # Layout components
│   │   ├── hooks/             # Custom React hooks
│   │   ├── services/          # API client
│   │   ├── utils/             # Helpers and formatters
│   │   └── App.jsx            # Main app component
│   └── package.json
│
├── server/                     # Express backend
│   ├── src/
│   │   ├── routes/            # API routes
│   │   ├── models/            # Database models
│   │   ├── middleware/        # Express middleware
│   │   └── server.js          # Server entry point
│   ├── scripts/               # Utility scripts
│   ├── data/                  # SQLite database
│   └── package.json
│
├── README.md                   # This file
└── package.json               # Root scripts
```

## 🎮 Usage

### Dashboard
View your financial overview with:
- Total income, expenses, and net savings
- Top spending categories
- Monthly trends over 6 months
- Income vs expenses comparison

### Managing Transactions
- **Add**: Click "Add Transaction" button or press `Ctrl+N`
- **Edit**: Click the edit icon on any transaction
- **Delete**: Click the delete icon (with confirmation)
- **Filter**: Use the filter panel to narrow down transactions

### Managing Categories
Navigate to the Categories page to:
- Create custom categories with colors and icons
- Edit existing categories
- Delete unused categories
- Filter by income/expense type

### Keyboard Shortcuts
- `Ctrl+N` / `Cmd+N` - Quick add transaction
- `Escape` - Close modal dialogs

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS 3** - Utility-first CSS framework
- **React Query** - Data fetching and caching
- **React Router 6** - Client-side routing
- **react-hook-form** - Form state management
- **Zod** - Schema validation
- **Recharts** - Chart visualizations
- **lucide-react** - Icon library
- **react-hot-toast** - Toast notifications
- **date-fns** - Date utilities

### Backend
- **Node.js** - Runtime environment
- **Express 5** - Web framework
- **better-sqlite3** - SQLite driver
- **express-validator** - Input validation
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger
- **dotenv** - Environment variables

## 📊 Database Schema

### Categories Table
```sql
CREATE TABLE categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  type TEXT CHECK(type IN ('income', 'expense')),
  color TEXT NOT NULL,
  icon TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Transactions Table
```sql
CREATE TABLE transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  type TEXT CHECK(type IN ('income', 'expense')),
  amount REAL NOT NULL CHECK(amount > 0),
  category_id INTEGER NOT NULL,
  description TEXT,
  date DATE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);
```

## 🔌 API Documentation

See [API.md](./server/API.md) for complete API documentation.

**Quick Reference:**
- `GET /api/transactions` - List transactions
- `POST /api/transactions` - Create transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction
- `GET /api/categories` - List categories
- `GET /api/stats/summary` - Financial summary
- `GET /api/stats/by-category` - Category breakdown
- `GET /api/stats/trends` - Monthly trends

## 🧪 Testing

### Manual Testing
The app has been tested with:
- ✅ 120+ transactions
- ✅ All CRUD operations
- ✅ Complex filtering scenarios
- ✅ Keyboard shortcuts
- ✅ Toast notifications
- ✅ Responsive design
- ✅ Cross-browser compatibility

### Seed Test Data
```bash
cd server
node scripts/seed-test-data.js
```

This will populate your database with 120 sample transactions for testing.

## 🎨 Customization

### Adding New Categories
1. Navigate to Categories page
2. Click "Add Category"
3. Choose a name, type, color, and icon
4. Save and start using it in transactions

### Customizing Colors
Edit `client/tailwind.config.js` to modify the color palette.

### Changing Icons
The app uses [lucide-react](https://lucide.dev) icons. Update `POPULAR_ICONS` in `CategoryForm.jsx` to add more options.

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 or 3001 is already in use:
```bash
# Kill process on port
lsof -ti:3000 | xargs kill -9
lsof -ti:3001 | xargs kill -9
```

### Database Issues
If you encounter database errors:
```bash
# Delete and recreate database
rm server/data/finance.db
# Restart the server to recreate
```

### Clear Cache
```bash
# Frontend
cd client && rm -rf node_modules/.vite

# Backend
cd server && rm -rf node_modules
```

## 📝 Development

### Available Scripts

**Root:**
- `npm run dev` - Start both frontend and backend
- `npm run dev:client` - Start frontend only
- `npm run dev:server` - Start backend only

**Client:**
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

**Server:**
- `npm run dev` - Start with nodemon
- `npm start` - Start production server

## 🚢 Deployment

### Frontend (Vite)
```bash
cd client
npm run build
# Deploy the 'dist' folder to your hosting provider
```

### Backend (Node.js)
```bash
cd server
# Set NODE_ENV=production
# Deploy to your Node.js hosting provider
```

## 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome!

## 📄 License

MIT License - feel free to use this project for learning or personal use.

## 🙏 Acknowledgments

- Design inspiration from [Notion](https://notion.so) and [Mint](https://mint.com)
- Icons by [Lucide](https://lucide.dev)
- Charts by [Recharts](https://recharts.org)

## 📧 Support

If you encounter issues or have questions, please check:
1. This README
2. API documentation in `server/API.md`
3. The troubleshooting section above

---

**Built with ❤️ using React and Node.js**
