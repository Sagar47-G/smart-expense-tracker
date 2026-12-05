"use client";

import { useState } from "react";
import { Bot, Sparkles } from "lucide-react";
import { formatCurrency } from "../lib/format";

export default function AIInsights({ transactions }) {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function analyze() {
    setLoading(true); setError(""); setResult("");
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transactions })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Analysis failed.");
      setResult(data.analysis);
    } catch (err) {
      setError(err.message || "Could not get AI insights. Check your API key and try again.");
    } finally { setLoading(false); }
  }

  const expenses = transactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + Number(t.amount), 0);
  const income = transactions.filter((t) => t.type === "income").reduce((sum, t) => sum + Number(t.amount), 0);

  return <section className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-blue-50 p-5 shadow-sm">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3"><span className="rounded-xl bg-white p-3 text-emerald-700 shadow-sm"><Bot size={22} /></span><div><h2 className="font-bold text-slate-900">AI spending coach</h2><p className="mt-1 max-w-xl text-sm text-slate-600">Get a clear review of your spending patterns and realistic ways to save.</p></div></div>
      <button onClick={analyze} disabled={loading || transactions.length === 0} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"><Sparkles size={17} />{loading ? "Analyzing..." : "Analyze my spending"}</button>
    </div>
    <div className="mt-4 flex flex-wrap gap-2 text-xs"><span className="rounded-full bg-white px-3 py-1.5 text-slate-600">Income: {formatCurrency(income)}</span><span className="rounded-full bg-white px-3 py-1.5 text-slate-600">Expenses: {formatCurrency(expenses)}</span></div>
    {loading && <p className="mt-4 animate-pulse text-sm text-emerald-800">Reviewing your transactions and identifying patterns...</p>}
    {error && <p className="mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
    {result && <div className="mt-5 whitespace-pre-wrap rounded-xl border border-emerald-100 bg-white p-4 text-sm leading-7 text-slate-700">{result}</div>}
  </section>;
}
