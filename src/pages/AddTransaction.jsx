import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTransaction, editTransaction } from "../redux/transactionSlice";
import { useNavigate, useLocation } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import "../styles/addTransaction.css";

function AddTransaction() {
  const location = useLocation();
  const editing = location.state && location.state.transaction;
  const tx = editing ? location.state.transaction : null;

  const [text, setText] = useState(tx?.title || "");
  const [amount, setAmount] = useState(tx ? tx.amount : "");
  const [type, setType] = useState(tx ? tx.type : "Income");
  const [date, setDate] = useState(
    tx ? tx.date.split("/").reverse().join("-") : ""
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const transactions = useSelector((s) => s.transactions.list);
  const balance = transactions
    .filter((t) => t.id !== (tx?.id || null))
    .reduce((acc, t) => {
      return String(t.type).toLowerCase() === "income"
        ? acc + Number(t.amount)
        : acc - Number(t.amount);
    }, 0);

  useEffect(() => {
    if (!date) {
      const today = new Date().toISOString().split("T")[0];
      setDate(today);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (!text || isNaN(amt) || amt <= 0) {
      alert("Enter valid description and amount");
      return;
    }

    if (type === "Expenditure" && amt > balance) {
      alert("Cannot add expenditure greater than available balance");
      return;
    }
    const payload = {
      id: tx?.id || uuidv4(),
      title: text,
      amount: amt,
      type,
      date,
    };

    if (tx) {
      dispatch(editTransaction(payload));
    } else {
      dispatch(addTransaction(payload));
    }
    navigate("/history");
  };

  return (
    <div className="add-container">
      <h2>{tx ? "Edit Transaction" : "Add Transaction"}</h2>
      <form onSubmit={handleSubmit} className="add-form">
        <input
          type="text"
          placeholder="Description"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0"
          step="0.01"
          required
        />

        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="Income">Income</option>
          <option value="Expenditure">Expenditure</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <div className="add-actions">
          <button type="submit" className="btn-primary">
            {tx ? "Save Changes" : "Add"}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate("/")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddTransaction;
