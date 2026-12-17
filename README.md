# ExpenseWise – Personal Expense Tracker (React.js)

**Features**
1. Login and Registration with protected routes (session kept in localStorage, passwords stored as SHA-256 hashes).
2. Expense management: add, edit, delete income and expenses, with categories, search, month and type filters.
3. Analytics: income, expense and balance summary plus a spending-by-category pie chart.

**Tech:** HTML, CSS, Bootstrap 5, React 18, React Router (HashRouter), Context API, Hooks, Recharts, Vite, localStorage.

## Run locally
    npm install
    npm run dev

## Deploy
Push to GitHub, then import the repo on vercel.com (Vite preset is detected automatically) and click Deploy.

Note: this is a front-end demo. Data lives in the browser, so each browser has its own accounts.
