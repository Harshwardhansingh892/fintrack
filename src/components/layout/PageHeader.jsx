import React from "react";

const PAGE_TITLES = {
  dashboard: { title: "Dashboard", sub: "Your financial overview at a glance" },
  transactions: { title: "Transactions", sub: "All your income and expenses" },
  insights: { title: "Insights", sub: "Patterns and observations from your data" },
};

export default function PageHeader({ activeTab }) {
  const { title, sub } = PAGE_TITLES[activeTab];

  return (
    <header className="page-header">
      <div>
        <h1 className="page-title">{title}</h1>
        <p className="page-sub">{sub}</p>
      </div>
      <div className="header-right">
        <div className="date-chip">
          {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
        </div>
      </div>
    </header>
  );
}
