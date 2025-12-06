import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { exportCSV } from "../utils/exportCSV";
import { removeTransaction } from "../redux/transactionSlice";
import { useNavigate } from "react-router-dom";
import "../styles/history.css";

function ConfirmModal({ open, onClose, onConfirm, message }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <p>{message}</p>
        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-primary" onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

function History() {
  const allTransactions = useSelector((state) => state.transactions.list);
  const [month, setMonth] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const filtered = month
    ? allTransactions.filter((t) => {
        const [day, mon, year] = t.date.split("/").map(Number);
        return mon - 1 === Number(month);
      })
    : allTransactions;

  const onEdit = (t) => {
    navigate("/add", { state: { transaction: t } });
  };

  const onDeleteClick = (t) => {
    setSelected(t);
    setModalOpen(true);
  };

  const confirmDelete = () => {
    if (selected) dispatch(removeTransaction(selected.id));
    setModalOpen(false);
    setSelected(null);
  };

  return (
    <div className="history-container">
      <h2>Transaction History</h2>

      <div className="filter-section">
        <select
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="month-select"
        >
          <option value="">All Months</option>
          {[...Array(12).keys()].map((m) => (
            <option key={m} value={m}>
              {new Date(2023, m).toLocaleString("default", { month: "long" })}
            </option>
          ))}
        </select>
        <button onClick={() => exportCSV(filtered)} className="btn-primary">
          Export CSV
        </button>
      </div>

      <div className="transactions-grid">
        {filtered.length === 0 ? (
          <p className="no-tx">No transactions</p>
        ) : (
          filtered.map((t) => (
            <div
              key={t.id}
              className={`tx-card ${
                t.type === "Income" ? "tx-income" : "tx-expense"
              }`}
            >
              <div className="tx-left">
                <div className="tx-icon">
                  {t.type === "Income" ? "🪙" : "📉"}
                </div>
                <div className="tx-main">
                  <div className="tx-title">{t.title}</div>
                  <div className="tx-date">{t.date}</div>
                </div>
              </div>
              <div className="tx-right">
                <div className="tx-amount">₹{Number(t.amount).toFixed(2)}</div>
                <div className="tx-actions">
                  <button className="edit-btn" onClick={() => onEdit(t)}>
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => onDeleteClick(t)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <ConfirmModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={confirmDelete}
        message={"Are you sure you want to delete this transaction?"}
      />
    </div>
  );
}

export default History;
