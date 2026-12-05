"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { formatCurrency } from "../lib/format";

const COLORS = ["#059669", "#3b82f6", "#f59e0b", "#8b5cf6", "#f43f5e", "#64748b", "#06b6d4"];

export default function SpendingChart({ transactions }) {
  const totals = transactions.filter((t) => t.type === "expense").reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
    return acc;
  }, {});
  const data = Object.entries(totals).map(([name, value]) => ({ name, value })).sort((a,b) => b.value-a.value);
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <h2 className="font-bold text-slate-900">Spending by category</h2>
        <p className="mt-1 text-sm text-slate-500">Where your money is going</p>
      </div>
      {data.length ? (
        <div className="mt-3 grid items-center gap-3 sm:grid-cols-[1fr_1fr]">
          <div className="h-52 min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart><Pie data={data} dataKey="value" nameKey="name" innerRadius={52} outerRadius={82} paddingAngle={3}>
                {data.map((entry, index) => <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />)}
              </Pie><Tooltip formatter={(value) => formatCurrency(value)} /></PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {data.slice(0, 6).map((item, index) => (
              <div key={item.name} className="flex items-center justify-between gap-2 text-sm">
                <span className="flex items-center gap-2 text-slate-600"><i className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />{item.name}</span>
                <strong className="text-slate-900">{formatCurrency(item.value)}</strong>
              </div>
            ))}
          </div>
        </div>
      ) : <div className="grid h-52 place-items-center text-sm text-slate-400">Add an expense to see your breakdown.</div>}
    </section>
  );
}
