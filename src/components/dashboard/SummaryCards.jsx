import React from "react";
import { useApp } from "../../context/AppContext";
import { formatCurrency } from "../../utils/formatters";
import ArrowIcon from "../ui/ArrowIcon";

export default function SummaryCards() {
  const { state } = useApp();
  const { transactions } = state;

  const totalIncome = transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100) : 0;

  const cards = [
    {
      label: "Net Balance",
      value: balance,
      sub: "All time",
      accent: "#5b8dee",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M2 8h16" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="6" cy="12" r="1" fill="currentColor"/>
        </svg>
      ),
      trend: balance > 0,
    },
    {
      label: "Total Income",
      value: totalIncome,
      sub: "All months",
      accent: "#22c55e",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 3v14M10 3L6 7M10 3L14 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3 17h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
      trend: true,
    },
    {
      label: "Total Expenses",
      value: totalExpenses,
      sub: "All months",
      accent: "#ef4444",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 17V3M10 17L6 13M10 17L14 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3 3h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
      trend: false,
    },
    {
      label: "Savings Rate",
      value: null,
      display: `${savingsRate}%`,
      sub: savingsRate >= 20 ? "Great job!" : "Room to improve",
      accent: "#a855f7",
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 2a8 8 0 100 16A8 8 0 0010 2z" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M10 6v4l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
      trend: savingsRate >= 20,
    },
  ];

  return (
    <div className="summary-grid">
      {cards.map((card) => (
        <div key={card.label} className="summary-card" style={{ "--accent": card.accent }}>
          <div className="card-header">
            <span className="card-label">{card.label}</span>
            <span className="card-icon-wrap" style={{ "--accent": card.accent }}>
              {card.icon}
            </span>
          </div>
          <div className="card-value">
            {card.display ?? formatCurrency(card.value)}
          </div>
          <div className="card-footer">
            <ArrowIcon up={card.trend} />
            <span className="card-sub">{card.sub}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
