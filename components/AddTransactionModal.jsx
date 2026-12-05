"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

const categories = ["Food", "Transport", "Shopping", "Bills", "Health", "Education", "Entertainment", "Salary", "Freelance", "Other"];
const today = () => new Date().toISOString().slice(0, 10);

export default function AddTransactionModal({ open, onClose, onSave, editing }) {
  const [form, setForm] = useState({ title: "", amount: "", type: "expense", category: "Food", date: today(), note: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setForm(editing ? { ...editing, amount: String(editing.amount) } : { title: "", amount: "", type: "expense", category: "Food", date: today(), note: "" });
      setError("");
    }
  }, [open, editing]);

  if (!open) return null;
  const change = (e) => setForm((current) => ({ ...current, [e.target.name]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError("Enter a transaction title.");
    if (!Number.isFinite(Number(form.amount)) || Number(form.amount) <= 0) return setError("Enter an amount greater than zero.");
    if (!form.date) return setError("Choose a date.");
    onSave({ ...form, title: form.title.trim(), amount: Number(form.amount) });
  };

  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
    <form onSubmit={submit} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
      <div className="mb-5 flex items-center justify-between"><div><h2 className="text-xl font-bold text-slate-900">{editing ? "Edit transaction" : "Add transaction"}</h2><p className="mt-1 text-sm text-slate-500">Enter the details below.</p></div><button type="button" onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={20} /></button></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="field sm:col-span-2">Title<input name="title" value={form.title} onChange={change} placeholder="e.g. Grocery shopping" /></label>
        <label className="field">Amount (₹)<input name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={change} placeholder="0.00" /></label>
        <label className="field">Type<select name="type" value={form.type} onChange={change}><option value="expense">Expense</option><option value="income">Income</option></select></label>
        <label className="field">Category<select name="category" value={form.category} onChange={change}>{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
        <label className="field">Date<input name="date" type="date" value={form.date} onChange={change} /></label>
        <label className="field sm:col-span-2">Note (optional)<textarea name="note" value={form.note} onChange={change} rows="2" placeholder="Add a short note..." /></label>
      </div>
      {error && <p className="mt-3 text-sm font-medium text-rose-600">{error}</p>}
      <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button><button type="submit" className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700">{editing ? "Save changes" : "Add transaction"}</button></div>
    </form>
  </div>;
}
