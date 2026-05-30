import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { CATEGORIES } from "../../data/constants";
import { formatCurrency } from "../../utils/formatters";
import TransactionModal from "./TransactionModal";

export default function Transactions() {
  const { state, dispatch } = useApp();
  const { transactions, filters, sortBy, sortDir, role } = state;
  const [modal, setModal] = useState(null);

  const isAdmin = role === "admin";

  let list = [...transactions];
  if (filters.type !== "all") list = list.filter((t) => t.type === filters.type);
  if (filters.category !== "all") list = list.filter((t) => t.category === filters.category);
  if (filters.search) {
    const q = filters.search.toLowerCase();
    list = list.filter((t) => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
  }
  list.sort((a, b) => {
    let val;
    if (sortBy === "date") val = a.date.localeCompare(b.date);
    else if (sortBy === "amount") val = a.amount - b.amount;
    else val = a.description.localeCompare(b.description);
    return sortDir === "asc" ? val : -val;
  });

  const SortIcon = ({ col }) => {
    if (sortBy !== col) return <span style={{ opacity: 0.3 }}>↕</span>;
    return <span>{sortDir === "asc" ? "↑" : "↓"}</span>;
  };

  return (
    <div className="transactions-section">
      {modal === "add" && (
        <TransactionModal
          onClose={() => setModal(null)}
          onSave={(t) => { dispatch({ type: "ADD_TRANSACTION", payload: t }); setModal(null); }}
        />
      )}
      {modal && modal.id && (
        <TransactionModal
          initial={modal}
          onClose={() => setModal(null)}
          onSave={(t) => { dispatch({ type: "EDIT_TRANSACTION", payload: { ...t, id: modal.id } }); setModal(null); }}
        />
      )}

      <div className="txn-toolbar">
        <div className="txn-filters">
          <div className="search-wrap">
            <svg className="search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.3"/>
              <path d="M10.5 10.5L13 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
            </svg>
            <input
              className="search-input"
              placeholder="Search transactions..."
              value={filters.search}
              onChange={(e) => dispatch({ type: "SET_FILTER", payload: { search: e.target.value } })}
            />
          </div>
          <select
            className="filter-select"
            value={filters.type}
            onChange={(e) => dispatch({ type: "SET_FILTER", payload: { type: e.target.value } })}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select
            className="filter-select"
            value={filters.category}
            onChange={(e) => dispatch({ type: "SET_FILTER", payload: { category: e.target.value } })}
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        {isAdmin && (
          <button className="btn-primary" onClick={() => setModal("add")}>
            + Add Transaction
          </button>
        )}
      </div>

      <div className="txn-count">{list.length} transactions</div>

      <div className="txn-table-wrap">
        <table className="txn-table">
          <thead>
            <tr>
              <th onClick={() => dispatch({ type: "SET_SORT", payload: { sortBy: "date" } })} className="sortable">
                Date <SortIcon col="date" />
              </th>
              <th onClick={() => dispatch({ type: "SET_SORT", payload: { sortBy: "description" } })} className="sortable">
                Description <SortIcon col="description" />
              </th>
              <th>Category</th>
              <th>Type</th>
              <th onClick={() => dispatch({ type: "SET_SORT", payload: { sortBy: "amount" } })} className="sortable">
                Amount <SortIcon col="amount" />
              </th>
              {isAdmin && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {list.length === 0 ? (
              <tr>
                <td colSpan={isAdmin ? 6 : 5} className="empty-state">
                  <div className="empty-icon">🔍</div>
                  <div>No transactions found</div>
                </td>
              </tr>
            ) : (
              list.map((t) => (
                <tr key={t.id} className="txn-row">
                  <td className="txn-date">{new Date(t.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</td>
                  <td className="txn-desc">{t.description}</td>
                  <td><span className="category-pill">{t.category}</span></td>
                  <td>
                    <span className={`type-badge ${t.type}`}>
                      {t.type === "income" ? "↑" : "↓"} {t.type}
                    </span>
                  </td>
                  <td className={`txn-amount ${t.type}`}>
                    {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                  </td>
                  {isAdmin && (
                    <td className="txn-actions">
                      <button className="action-btn edit" onClick={() => setModal(t)}>Edit</button>
                      <button
                        className="action-btn delete"
                        onClick={() => dispatch({ type: "DELETE_TRANSACTION", payload: t.id })}
                      >
                        Del
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
