"use client";

import { ArrowDownLeft, ArrowUpRight, Pencil, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { formatCurrency, formatDate } from "../lib/format";

export default function TransactionList({ transactions, onEdit, onDelete }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const filtered = useMemo(() => transactions.filter((item) => {
    const matchesQuery = `${item.title} ${item.category}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (filter === "all" || item.type === filter);
  }), [transactions, query, filter]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div><h2 className="font-bold text-slate-900">Transactions</h2><p className="mt-1 text-sm text-slate-500">Your latest income and expenses</p></div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 sm:w-40" /></div>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500"><option value="all">All types</option><option value="income">Income</option><option value="expense">Expenses</option></select>
        </div>
      </div>
      <div className="mt-5 space-y-1">
        {filtered.length ? filtered.map((item) => {
          const isIncome = item.type === "income";
          return <div key={item.id} className="flex items-center gap-3 rounded-xl px-2 py-3 transition hover:bg-slate-50">
            <span className={`rounded-xl p-2.5 ${isIncome ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>{isIncome ? <ArrowDownLeft size={19} /> : <ArrowUpRight size={19} />}</span>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-800">{item.title}</p><p className="mt-0.5 text-xs text-slate-500">{item.category} · {formatDate(item.date)}</p></div>
            <p className={`whitespace-nowrap text-sm font-bold ${isIncome ? "text-emerald-700" : "text-slate-900"}`}>{isIncome ? "+" : "−"}{formatCurrency(item.amount)}</p>
            <button onClick={() => onEdit(item)} aria-label="Edit transaction" className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-700"><Pencil size={16} /></button>
            <button onClick={() => onDelete(item.id)} aria-label="Delete transaction" className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-700"><Trash2 size={16} /></button>
          </div>;
        }) : <p className="py-10 text-center text-sm text-slate-400">No matching transactions.</p>}
      </div>
    </section>
  );
}
