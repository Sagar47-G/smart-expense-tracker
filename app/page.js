"use client";

import { useState } from "react";
import { useExpenses } from "../context/ExpenseContext";
import Header from "../components/Header";
import Dashboard from "../components/Dashboard";
import AddTransactionModal from "../components/AddTransactionModal";

export default function Home() {
  const { transactions, addTransaction, updateTransaction, deleteTransaction, ready } = useExpenses();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  function openAdd() { setEditing(null); setModalOpen(true); }
  function openEdit(item) { setEditing(item); setModalOpen(true); }
  function save(item) {
    if (editing) updateTransaction(editing.id, item);
    else addTransaction(item);
    setModalOpen(false); setEditing(null);
  }
  function remove(id) {
    if (window.confirm("Delete this transaction? This cannot be undone.")) deleteTransaction(id);
  }

  return <main className="min-h-screen bg-slate-50 px-4 py-7 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl space-y-7">
      <Header onAdd={openAdd} />
      <div className="rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800"><strong>Demo data:</strong> Sample transactions are included. Add, edit, or delete them to test the app. Your changes are saved in this browser.</div>
      {ready ? <Dashboard transactions={transactions} onEdit={openEdit} onDelete={remove} /> : <div className="rounded-2xl bg-white p-10 text-center text-slate-500">Loading your transactions...</div>}
      <footer className="pb-3 text-center text-xs text-slate-400">Smart Expense Tracker · Built with Next.js, React Context, Tailwind CSS & Gemini AI</footer>
    </div>
    <AddTransactionModal open={modalOpen} onClose={() => { setModalOpen(false); setEditing(null); }} onSave={save} editing={editing} />
  </main>;
}
