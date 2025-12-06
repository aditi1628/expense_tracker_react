import React from "react";
import "../styles/TransactionItem.css";

const TransactionItem = ({ transaction, index }) => {
  return (
    <tr className="transaction-row">
      <td>{index + 1}</td>
      <td>{transaction.date}</td>
      <td>{transaction.title}</td>
      <td>{transaction.type}</td>
      <td
        className={
          transaction.type === "Income" ? "amount-income" : "amount-expense"
        }
      >
        ₹{Math.abs(transaction.amount).toFixed(2)}
      </td>
    </tr>
  );
};

export default TransactionItem;
