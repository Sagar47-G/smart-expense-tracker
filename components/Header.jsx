"use client";

import { Wallet, Plus } from "lucide-react";

export default function Header({ onAdd }) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-emerald-600 p-3 text-white shadow-lg shadow-emerald-200"><Wallet size={24} /></div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">Personal finance</p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Smart Expense Tracker</h1>
        </div>
      </div>
      <button onClick={onAdd} className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-700">
        <Plus size={18} /> Add transaction
      </button>
    </header>
  );
}
