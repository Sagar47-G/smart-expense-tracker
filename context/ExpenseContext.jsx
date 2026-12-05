"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const ExpenseContext = createContext(null);
const STORAGE_KEY = "smart-expense-tracker-transactions";

const starterTransactions = [
  { id: "demo-1", title: "Monthly salary", amount: 35000, type: "income", category: "Salary", date: "2026-12-01", note: "Demo transaction" },
  { id: "demo-2", title: "Groceries", amount: 3200, type: "expense", category: "Food", date: "2026-12-02", note: "" },
  { id: "demo-3", title: "Bus pass", amount: 900, type: "expense", category: "Transport", date: "2026-12-03", note: "" },
  { id: "demo-4", title: "Freelance work", amount: 5000, type: "income", category: "Other", date: "2026-12-04", note: "" },
  { id: "demo-5", title: "Mobile recharge", amount: 399, type: "expense", category: "Bills", date: "2026-12-04", note: "" }
];

export function ExpenseProvider({ children }) {
  const [transactions, setTransactions] = useState(starterTransactions);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setTransactions(JSON.parse(saved));
    } catch (error) {
      console.error("Could not load saved transactions:", error);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions, ready]);

  const addTransaction = useCallback((transaction) => {
    setTransactions((current) => [{ ...transaction, id: crypto.randomUUID() }, ...current]);
  }, []);

  const updateTransaction = useCallback((id, changes) => {
    setTransactions((current) => current.map((item) => item.id === id ? { ...item, ...changes } : item));
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions((current) => current.filter((item) => item.id !== id));
  }, []);

  const value = useMemo(() => ({
    transactions, addTransaction, updateTransaction, deleteTransaction, ready
  }), [transactions, addTransaction, updateTransaction, deleteTransaction, ready]);

  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>;
}

export function useExpenses() {
  const context = useContext(ExpenseContext);
  if (!context) throw new Error("useExpenses must be used inside ExpenseProvider");
  return context;
}
