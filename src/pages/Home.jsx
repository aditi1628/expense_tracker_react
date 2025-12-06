import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import "../styles/home.css";
import {
  selectMonthlySummary,
  selectTransactions,
} from "../redux/transactionSlice";

ChartJS.register(
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function Home() {
  // selectors
  const transactions = useSelector(selectTransactions);
  const monthlySummary = useSelector(selectMonthlySummary);

  // compute totals
  const income = transactions
    .filter((t) => t.type === "Income")
    .reduce((s, t) => s + Number(t.amount), 0);

  const expense = transactions
    .filter((t) => t.type === "Expenditure")
    .reduce((s, t) => s + Number(t.amount), 0);

  const balance = income - expense;
  const finalBalance = Math.max(balance, 0);

  // loading skeleton
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400); // short flash
    return () => clearTimeout(t);
  }, []);

  const pieData = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        data: [income, expense],
        backgroundColor: ["#4caf50", "#f44336"],
      },
    ],
  };

  const barData = {
    labels: ["Balance", "Income", "Expense"],
    datasets: [
      {
        label: "Amount",
        data: [finalBalance, income, expense],
        backgroundColor: ["#2196f3", "#4caf50", "#f44336"],
      },
    ],
  };

  return (
    <div className="home-container">
      {loading ? (
        <div className="summary skeleton">
          <div className="skeleton-line big" />
          <div className="skeleton-line" />
          <div className="skeleton-line" />
        </div>
      ) : (
        <>
          <div className="summary">
            <p className="summary-balance">
              Balance: <span>₹{finalBalance}</span>
            </p>
            <p className="summary-income">
              🪙 Income: <span>₹{income}</span>
            </p>
            <p className="summary-expense">
              📉 Expense: <span>₹{expense}</span>
            </p>
          </div>

          {/* Monthly Summary Cards */}
          <div className="monthly-cards">
            {monthlySummary.length === 0 ? (
              <div className="no-months">No monthly data yet</div>
            ) : (
              monthlySummary.slice(0, 6).map((m) => (
                <div key={`${m.year}-${m.month}`} className="month-card">
                  <div className="month-title">{m.monthName}</div>
                  <div className="month-values">
                    <div>Income: ₹{m.income}</div>
                    <div>Expense: ₹{m.expense}</div>
                    <div>Balance: ₹{m.balance}</div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="chart-section">
            <h3>Financial Overview</h3>
            <div className="chart-row">
              <div className="chart-container">
                <Pie data={pieData} />
              </div>
              <div className="chart-container">
                <Bar data={barData} />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
