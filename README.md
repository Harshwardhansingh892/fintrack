# Fintrack – Personal Finance Dashboard

A React + Vite finance dashboard with dark mode, transaction management, and spending insights.

## Project Structure

```
src/
├── main.jsx                             Entry point
├── App.jsx                              App shell (provider + tab router)
│
├── styles/                              CSS split by concern
│   ├── global.css                       Reset, CSS variables, buttons
│   ├── theme.css                        Light / dark mode tokens
│   ├── layout.css                       App shell & page header
│   ├── sidebar.css                      Sidebar navigation
│   ├── dashboard.css                    Summary cards & charts
│   ├── transactions.css                 Table, filters, modal
│   └── insights.css                     Insight cards & monthly table
│
├── components/
│   ├── layout/                          App-shell components
│   │   ├── Sidebar.jsx
│   │   └── PageHeader.jsx
│   ├── dashboard/                       Dashboard tab
│   │   ├── Dashboard.jsx
│   │   ├── SummaryCards.jsx
│   │   ├── BarChart.jsx
│   │   └── DonutChart.jsx
│   ├── transactions/                    Transactions tab
│   │   ├── Transactions.jsx
│   │   └── TransactionModal.jsx
│   ├── insights/                        Insights tab
│   │   ├── Insights.jsx
│   │   └── InsightCard.jsx
│   └── ui/                              Shared reusable primitives
│       └── ArrowIcon.jsx
│
├── context/
│   └── AppContext.jsx                   Global state (useReducer)
│
├── data/
│   ├── constants.js                     Categories & color mappings
│   ├── mockTransactions.js              Seed transaction data
│   └── transformers.js                  Data aggregation utilities
│
├── hooks/                               Future custom hooks
│
└── utils/
    └── formatters.js                    Currency formatting
```

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```
