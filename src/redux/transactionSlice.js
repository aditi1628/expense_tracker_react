import { createSlice } from "@reduxjs/toolkit";
import dayjs from "dayjs";

const normalizeType = (t) => {
  if (!t) return "";
  const s = String(t).toLowerCase();
  if (s.includes("inc")) return "Income";
  if (s.includes("exp")) return "Expenditure";
  return t.charAt(0).toUpperCase() + t.slice(1);
};

const initialState = {
  list: [], // {id, title, amount:number (positive), date: "DD/MM/YYYY", type: "Income" or "Expenditure"}
  loading: false,
};

const transactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    addTransaction: (state, action) => {
      const payload = action.payload;
      const amount = Number(payload.amount);

      // Use type from form if provided
      const type = payload.type || (amount >= 0 ? "Income" : "Expenditure");

      // Format date to DD/MM/YYYY
      let dateStr = payload.date || dayjs().format("DD/MM/YYYY");
      if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
        dateStr = dayjs(dateStr).format("DD/MM/YYYY");
      } else if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateStr) === false) {
        dateStr = dayjs(dateStr).format("DD/MM/YYYY");
      }

      state.list.push({
        id: payload.id || Date.now(),
        title: payload.title || payload.text || "",
        amount: Math.abs(amount),
        date: dateStr,
        type: normalizeType(type),
      });
    },

    editTransaction: (state, action) => {
      const payload = action.payload;
      const idx = state.list.findIndex((t) => t.id === payload.id);
      if (idx === -1) return;
      const amount = Number(payload.amount);
      let dateStr = payload.date || dayjs.format("DD/MM/YYYY");
      if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
        dateStr = dayjs(dateStr).format("DD/MM/YYYY");
      } else if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateStr) === false) {
        dateStr = dayjs(dateStr).format("DD/MM/YYYY");
      }
      state.list[idx] = {
        ...state.list[idx],
        title: payload.title ?? state.list[idx].title,
        amount: Math.abs(amount),
        date: dateStr,
        type: normalizeType(payload.type || state.list[idx].type),
      };
    },

    removeTransaction: (state, action) => {
      state.list = state.list.filter((t) => t.id !== action.payload);
    },

    clearAll: (state) => {
      state.list = [];
    },

    setLoading: (state, action) => {
      state.loading = !!action.payload;
    },
  },
});

// Selectors
export const selectTransactions = (state) => state.transactions.list || [];

export const selectIncome = (state) =>
  selectTransactions(state)
    .filter((t) => String(t.type).toLowerCase() === "income")
    .reduce((s, t) => s + Number(t.amount || 0), 0);

export const selectExpense = (state) =>
  selectTransactions(state)
    .filter((t) => String(t.type).toLowerCase() === "expenditure")
    .reduce((s, t) => s + Number(t.amount || 0), 0);

export const selectMonthlySummary = (state) => {
  const list = selectTransactions(state);
  const map = {};
  list.forEach((t) => {
    const [d, m, y] = String(t.date).split("/").map(Number);
    const key = `${y}-${m}`;
    if (!map[key]) map[key] = { year: y, month: m, income: 0, expense: 0 };
    if (String(t.type).toLowerCase() === "income")
      map[key].income += Number(t.amount || 0);
    else map[key].expense += Number(t.amount || 0);
  });

  return Object.keys(map)
    .map((k) => {
      const item = map[k];
      return {
        year: item.year,
        month: item.month,
        monthIndex0: item.month - 1,
        monthName: dayjs(
          `${item.year}-${String(item.month).padStart(2, "0")}-01`
        ).format("MMMM YYYY"),
        income: item.income,
        expense: item.expense,
        balance: Math.max(0, item.income - item.expense),
      };
    })
    .sort((a, b) => (a.year === b.year ? a.month - b.month : a.year - b.year))
    .reverse();
};

export const {
  addTransaction,
  editTransaction,
  removeTransaction,
  clearAll,
  setLoading,
} = transactionSlice.actions;

export default transactionSlice.reducer;
