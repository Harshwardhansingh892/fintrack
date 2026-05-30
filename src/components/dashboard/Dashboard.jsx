import React from "react";
import SummaryCards from "./SummaryCards";
import BarChart from "./BarChart";
import DonutChart from "./DonutChart";

export default function Dashboard() {
  return (
    <div className="dashboard-content">
      <SummaryCards />
      <div className="charts-row">
        <BarChart />
        <DonutChart />
      </div>
    </div>
  );
}
