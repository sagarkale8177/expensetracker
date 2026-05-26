# Expense Tracker

A polished expense tracker app built with React, Vite, Tailwind CSS, and a simple localStorage-backed login/signup system.

## What this project includes

- User authentication flow with signup, login, and logout
- Protected dashboard for managing expenses and income
- Transaction form with category, amount, date, and type selection
- Live transaction list with edit and delete actions
- Summary cards showing balance, income, and expenses
- LocalStorage persistence for user data and transactions
- Soft, modern UI tuned for an attractive, human-friendly experience

## Run the project locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the browser at the URL shown in the terminal, usually:

```bash
http://localhost:5173
```

## Build for production

```bash
npm run build
```

## Preview the production build

```bash
npm run preview
```

## Notes

- The app uses `localStorage` for storing authenticated users and transaction history.
- Currency values are displayed with the rupee symbol (`₹`).
- This is a frontend-only project and does not include a backend API.

## Project structure

- `src/main.jsx` - app entry point and router setup
- `src/App.jsx` - page routing and protected route configuration
- `src/components/` - reusable UI components
- `src/pages/` - login, signup, and dashboard pages
- `src/hooks/` - custom hooks for localStorage support
- `src/utils/` - shared helper utilities
