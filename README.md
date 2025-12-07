# 💰 Finance Manager

> A modern, AI-powered personal finance management application built with the MERN stack featuring intelligent spending insights and beautiful visualizations.

[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green.svg)](https://www.mongodb.com/atlas)
[![React](https://img.shields.io/badge/React-18.x-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-14+-brightgreen.svg)](https://nodejs.org/)
[![Gemini AI](https://img.shields.io/badge/AI-Google%20Gemini-orange.svg)](https://ai.google.dev/)

## ✨ Overview

Finance Manager is a comprehensive full-stack application designed to help users take control of their financial life. Track expenses effortlessly, set intelligent budgets, and receive AI-powered insights to make smarter financial decisions—all with a beautiful, responsive interface that works seamlessly across all devices.

## 🚀 Key Features

### 📊 Smart Dashboard

- Real-time spending overview with interactive charts
- Category-wise expense breakdown using Recharts
- Monthly spending trends and patterns
- Budget status with visual progress indicators
- AI-generated financial insights

### 💳 Transaction Management

- Quick manual transaction entry with emoji icons
- Intelligent auto-categorization (🍕 Food, 🚗 Transport, 🏠 Rent, etc.)
- Bulk CSV import with drag-and-drop support
- Advanced filtering by date range and category
- Comprehensive transaction history

### 🎯 Budget Planning

- Flexible monthly and category-specific budgets
- Real-time progress tracking with color-coded alerts
- Customizable warning thresholds (e.g., 80% usage alerts)
- Visual budget status indicators
- Historical budget performance

### 🤖 AI Financial Insights

- Powered by Google Gemini AI
- Personalized spending pattern analysis
- Smart saving recommendations
- Category-wise spending breakdown
- Achievable monthly saving goals
- Actionable improvement suggestions

### 🔐 Secure Authentication

- JWT-based secure login system
- Password encryption with bcrypt
- Protected routes and sessions
- Token-based API authentication

### 📱 Fully Responsive Design

- Mobile-first approach
- Optimized for phones, tablets, and desktops
- 44px touch targets for mobile usability
- Prevents iOS zoom with 16px inputs
- Hamburger menu with smooth sidebar navigation

## 🛠️ Technology Stack

### Frontend

| Technology          | Purpose                        |
| ------------------- | ------------------------------ |
| **React 18.x**      | Modern UI framework with hooks |
| **React Router v6** | Client-side routing            |
| **Axios**           | Promise-based HTTP client      |
| **Recharts**        | Beautiful, responsive charts   |
| **Context API**     | Global state management        |

### Backend

| Technology           | Purpose                      |
| -------------------- | ---------------------------- |
| **Node.js**          | JavaScript runtime           |
| **Express.js**       | Web application framework    |
| **MongoDB Atlas**    | Cloud database service       |
| **Mongoose**         | MongoDB object modeling      |
| **JWT**              | Secure authentication tokens |
| **Multer**           | File upload handling         |
| **CSV Parser**       | Bulk transaction import      |
| **Google Gemini AI** | AI-powered insights          |

### DevOps

- **Deployment**: Vercel (Frontend & Backend)
- **Database**: MongoDB Atlas (Cloud)
- **Version Control**: Git & GitHub

## 📁 Project Architecture

```
finance-manager/
│
├── client/                    # React Frontend Application
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/         # Authentication forms
│   │   │   │   ├── LoginForm.jsx
│   │   │   │   └── RegisterForm.jsx
│   │   │   ├── Budget/       # Budget management
│   │   │   │   ├── BudgetForm.jsx
│   │   │   │   └── BudgetProgress.jsx
│   │   │   ├── Dashboard/    # Dashboard widgets
│   │   │   │   ├── SpendingSummary.jsx
│   │   │   │   ├── CategoryChart.jsx
│   │   │   │   ├── SpendingActivityChart.jsx
│   │   │   │   ├── BudgetAlerts.jsx
│   │   │   │   └── AiInsights.jsx
│   │   │   ├── Layout/       # App layout & navigation
│   │   │   │   ├── Layout.jsx
│   │   │   │   └── Navbar.jsx
│   │   │   └── Transactions/ # Transaction features
│   │   │       ├── TransactionForm.jsx
│   │   │       ├── TransactionList.jsx
│   │   │       └── CSVUpload.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Transactions.jsx
│   │   │   ├── Budget.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── context/         # React Context
│   │   │   └── AuthContext.js
│   │   ├── utils/           # Utilities
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── responsive.css   # Mobile styles
│   │   └── index.js
│   └── package.json
│
├── server/                   # Node.js Backend API
│   ├── config/
│   │   └── db.js            # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── transactionController.js
│   │   ├── budgetController.js
│   │   └── aiController.js
│   ├── middleware/
│   │   └── auth.js          # JWT verification
│   ├── models/
│   │   ├── User.js
│   │   ├── Transaction.js
│   │   ├── Budget.js
│   │   └── AiAnalysis.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── transactionRoutes.js
│   │   ├── budgetRoutes.js
│   │   └── aiRoutes.js
│   ├── utils/
│   │   └── categorizeTransaction.js
│   ├── server.js            # Entry point
│   └── package.json
│
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites

- Node.js v14 or higher
- MongoDB Atlas account (free tier available)
- Google Gemini API key ([Get it here](https://ai.google.dev/))
- Git

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/se-akshay/Finance-Manager-.git
cd Finance-Manager-
```

### 2️⃣ Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/finance-manager?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_here
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

**Note**: Replace MongoDB credentials with your actual Atlas connection string.

Start the backend server:

```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### 3️⃣ Frontend Setup

Open a new terminal window:

```bash
cd client
npm install
```

Create a `.env` file in the `client/` directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm start
```

Frontend will open at `http://localhost:3000`

### 4️⃣ Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api

## 📡 API Reference

### Authentication Endpoints

```http
POST   /api/auth/register          # Register new user
POST   /api/auth/login             # Login user
GET    /api/auth/me                # Get current user info (Protected)
```

### Transaction Endpoints

```http
GET    /api/transactions           # Get all transactions (Protected)
GET    /api/transactions/:id       # Get single transaction (Protected)
POST   /api/transactions           # Create new transaction (Protected)
PUT    /api/transactions/:id       # Update transaction (Protected)
DELETE /api/transactions/:id       # Delete transaction (Protected)
POST   /api/transactions/upload    # Bulk CSV upload (Protected)
GET    /api/transactions/summary   # Get spending summary (Protected)
```

### Budget Endpoints

```http
GET    /api/budgets                # Get budget for current month (Protected)
POST   /api/budgets                # Create/Update budget (Protected)
GET    /api/budgets/all            # Get all budgets history (Protected)
DELETE /api/budgets/:id            # Delete budget (Protected)
```

### AI Analysis Endpoints

```http
POST   /api/ai/analyze             # Generate AI analysis (Protected)
GET    /api/ai/analysis            # Get analysis for month (Protected)
GET    /api/ai/history             # Get analysis history (Protected)
```

## 🎯 Feature Highlights

### Intelligent Auto-Categorization

Transactions are automatically categorized using smart keyword detection:

| Category             | Keywords                                                        |
| -------------------- | --------------------------------------------------------------- |
| 🍕 **Food**          | restaurant, cafe, grocery, food, uber eats, doordash, starbucks |
| 🚗 **Transport**     | uber, lyft, gas, fuel, parking, metro, bus, taxi                |
| 🏠 **Rent**          | rent, lease, housing, apartment                                 |
| 🛍️ **Shopping**      | amazon, walmart, target, shopping, clothing, mall               |
| 💊 **Healthcare**    | hospital, pharmacy, doctor, medical, health                     |
| 🎮 **Entertainment** | movie, cinema, game, netflix, spotify, entertainment            |
| 🔌 **Utilities**     | electric, water, internet, phone, utility                       |
| 📱 **Subscriptions** | subscription, membership, prime, hulu, disney                   |

### Budget Alert System

- 🟢 **Green**: Within budget (< alert threshold)
- 🟡 **Yellow**: Warning (≥ alert threshold, < 100%)
- 🔴 **Red**: Over budget (≥ 100% of budget)

### AI-Powered Insights

Google Gemini AI analyzes your spending to provide:

- Monthly spending pattern summary
- Top 3 spending categories
- Specific recommendations to reduce expenses
- Practical, actionable saving tips
- Realistic monthly saving goals based on your income

## 📤 CSV Import Format

Upload transactions in bulk using this CSV format:

```csv
date,description,amount
2024-12-01,Grocery Store,-85.50
2024-12-02,Monthly Salary,3500.00
2024-12-03,Gas Station,-45.00
2024-12-05,Netflix Subscription,-15.99
```

**Format Requirements**:

- **date**: Any standard date format (YYYY-MM-DD recommended)
- **description**: Transaction description (used for auto-categorization)
- **amount**: Negative for expenses, positive for income

## 🔒 Security Features

- ✅ Passwords hashed with bcrypt (10 salt rounds)
- ✅ JWT token-based authentication
- ✅ Protected API routes with middleware
- ✅ CORS configuration for API security
- ✅ Environment variables for sensitive data
- ✅ MongoDB connection string encryption

## 📱 Responsive Design Principles

- **Mobile-First**: Designed for small screens, scaled up
- **Fluid Typography**: `clamp()` for responsive text sizing
- **Flexible Grids**: CSS Grid with `auto-fit` and `minmax()`
- **Touch Targets**: Minimum 44px for all interactive elements
- **iOS Optimization**: 16px input font size prevents zoom
- **Breakpoints**: Seamless experience across all screen sizes

## 🚀 Deployment Guide

### Deploy Frontend to Vercel

1. **Push code to GitHub** (already done)
2. **Visit**: https://vercel.com/
3. **Import Project**: Select your GitHub repository
4. **Configure**:
   - Framework Preset: `Create React App`
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `build`
5. **Environment Variables**:
   ```
   REACT_APP_API_URL=https://your-backend-url.vercel.app/api
   ```
6. **Deploy**: Click Deploy button

### Deploy Backend to Vercel

1. **Import Project**: Same GitHub repository
2. **Configure**:
   - Root Directory: `server`
   - Build Command: (leave empty)
   - Output Directory: (leave empty)
3. **Environment Variables**:
   ```
   MONGO_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_jwt_secret
   GEMINI_API_KEY=your_gemini_api_key
   NODE_ENV=production
   CLIENT_URL=https://your-frontend-url.vercel.app
   ```
4. **Deploy**: Click Deploy button

### Update Frontend with Backend URL

After backend is deployed, update `REACT_APP_API_URL` in frontend environment variables with your actual backend URL.

## 🤝 Contributing

Contributions make the open-source community an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 👨‍💻 Developer

**Akshay Singh**

- GitHub: [@se-akshay](https://github.com/se-akshay)
- Repository: [Finance-Manager-](https://github.com/se-akshay/Finance-Manager-)

## 🙏 Acknowledgements

- [Google Gemini AI](https://ai.google.dev/) - Intelligent financial insights
- [MongoDB Atlas](https://www.mongodb.com/atlas) - Cloud database hosting
- [Vercel](https://vercel.com/) - Seamless deployment platform
- [Recharts](https://recharts.org/) - Beautiful React charts
- [React](https://reactjs.org/) - Amazing UI library
- [Express.js](https://expressjs.com/) - Fast backend framework

---

<div align="center">

**⭐ Star this repository if you find it helpful!**

Made with ❤️ and ☕ using the MERN Stack

</div>
