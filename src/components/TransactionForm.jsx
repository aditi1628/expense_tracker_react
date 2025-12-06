import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addTransaction } from "../redux/transactionSlice";
import "../styles/TransactionForm.css";

const TransactionForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Calculate balance
  const balance = useSelector((state) => {
    const income = state.transactions.list
      .filter((t) => t.type === "Income")
      .reduce((s, t) => s + t.amount, 0);

    const expense = state.transactions.list
      .filter((t) => t.type === "Expenditure")
      .reduce((s, t) => s + t.amount, 0);

    return income - expense;
  });

  const [title, setTitle] = useState("");
  const [amountText, setAmountText] = useState("");
  const [type, setType] = useState("Income");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const amount = parseFloat(amountText);
    if (!title || isNaN(amount) || amount === 0 || !date) {
      alert("Please enter valid details.");
      return;
    }

    if (type === "Expenditure" && balance <= 0) {
      alert("Cannot add expenditure because balance is 0");
      return;
    }

    dispatch(
      addTransaction({
        title,
        amount,
        type,
        date,
      })
    );

    navigate("/history");
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h3>Add New Transaction</h3>

      <label>Particulars</label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <label>Amount</label>
      <input
        type="number"
        value={amountText}
        onChange={(e) => setAmountText(e.target.value)}
      />

      <label>Type</label>
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="Income">Income</option>
        <option value="Expenditure">Expenditure</option>
      </select>

      <label>Date</label>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button className="btn-primary" type="submit">
        Add Transaction
      </button>

      <button
        className="btn-secondary"
        type="button"
        onClick={() => navigate("/")}
      >
        Cancel
      </button>
    </form>
  );
};

export default TransactionForm;
