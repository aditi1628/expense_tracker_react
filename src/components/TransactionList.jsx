import React from "react";
import { Link } from "react-router-dom";
import TransactionItem from "../components/TransactionItem";
import "../styles/TransactionList.css";

const TransactionList = ({ transactions }) => {
  return (
    <div className="history-container">
      <h3>Transaction History</h3>

      {transactions.length === 0 ? (
        <p>No transactions added yet.</p>
      ) : (
        <table className="history-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Date</th>
              <th>Title</th>
              <th>Type</th>
              <th>Amount</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((t, i) => (
              <TransactionItem key={t.id} transaction={t} index={i} />
            ))}
          </tbody>
        </table>
      )}

      <Link to="/" className="back-btn">
        ← Back to Home
      </Link>
    </div>
  );
};

export default TransactionList;

//use this figma design https://www.figma.com/community/file/1568126155952968406
//if income < expenditure then apply this validation that cannot spend money, no balance
//error boundary, outlet
