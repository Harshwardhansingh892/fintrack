import React from "react";

export default function InsightCard({ icon, title, value, sub, color }) {
  return (
    <div className="insight-card" style={{ "--c": color }}>
      <div className="insight-icon" style={{ background: color + "18", color }}>{icon}</div>
      <div className="insight-body">
        <div className="insight-title">{title}</div>
        <div className="insight-value">{value}</div>
        <div className="insight-sub">{sub}</div>
      </div>
    </div>
  );
}
