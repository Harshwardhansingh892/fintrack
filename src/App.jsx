import React from "react";
import { AppProvider, useApp } from "./context/AppContext";
import Sidebar from "./components/layout/Sidebar";
import PageHeader from "./components/layout/PageHeader";
import Dashboard from "./components/dashboard/Dashboard";
import Transactions from "./components/transactions/Transactions";
import Insights from "./components/insights/Insights";
import "./styles/global.css";
import "./styles/theme.css";
import "./styles/layout.css";
import "./styles/sidebar.css";
import "./styles/dashboard.css";
import "./styles/transactions.css";
import "./styles/insights.css";

function AppInner() {
  const { state } = useApp();
  const { activeTab, darkMode } = state;

  return (
    <div className={`app-root ${darkMode ? "dark" : "light"}`}>
      <Sidebar />
      <main className="main-content">
        <PageHeader activeTab={activeTab} />
        <div className="page-body">
          {activeTab === "dashboard" && <Dashboard />}
          {activeTab === "transactions" && <Transactions />}
          {activeTab === "insights" && <Insights />}
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
