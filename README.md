# Smart Expense Tracker

A responsive expense and income tracker built with Next.js App Router, React Context, Tailwind CSS, Recharts, and Gemini AI.

## Features
- Add, edit, and delete income and expense transactions.
- Dashboard totals: income, expenses, and balance.
- Category breakdown and recent transaction list.
- Search and filter transactions by type.
- Persistent browser storage using `localStorage`.
- AI spending analysis and practical saving suggestions using Gemini.
- Responsive layout for desktop and mobile.

## Requirements
- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

## Run locally
1. Extract the ZIP.
2. Open a terminal in the project folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env.local`.
5. Add your Gemini API key to `.env.local`:
   ```env
   GEMINI_API_KEY=your_actual_key
   ```
   Get a key at https://aistudio.google.com/app/apikey.
6. Start the development server:
   ```bash
   npm run dev
   ```
7. Open http://localhost:3000.

The tracker works without an AI key; only the AI analysis feature needs `GEMINI_API_KEY`.

## Project structure
```text
smart-expense-tracker/
├── app/
│   ├── api/analyze/route.js   # Server-side Gemini API endpoint
│   ├── globals.css            # Tailwind + app styles
│   ├── layout.js
│   └── page.js                # Main page
├── components/
│   ├── AddTransactionModal.jsx
│   ├── AIInsights.jsx
│   ├── Dashboard.jsx
│   ├── Header.jsx
│   ├── SummaryCard.jsx
│   ├── TransactionList.jsx
│   └── SpendingChart.jsx
├── context/
│   └── ExpenseContext.jsx     # Shared state + localStorage
├── lib/
│   └── format.js
├── .env.example
├── package.json
└── README.md
```

## Important security note
Never put the Gemini API key in a file beginning with `NEXT_PUBLIC_`, in client-side code, or in GitHub. The key is read only by the server route at `app/api/analyze/route.js`. Keep `.env.local` private.

## Deployment
Deploy on Vercel:
1. Push this project to a GitHub repository.
2. Import the repository at https://vercel.com.
3. Add `GEMINI_API_KEY` under Project Settings → Environment Variables.
4. Deploy.

## Notes
- Transaction data is stored in the current browser's local storage. It is not synced between devices and there is no login/account system.
- This is a practical assignment project/starter, not a bank-connected financial product.
