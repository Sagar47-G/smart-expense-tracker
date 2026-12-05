import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";
import { formatCurrency } from "../lib/format";

const icons = { income: ArrowDownLeft, expense: ArrowUpRight, balance: Wallet };
const styles = {
  income: "bg-emerald-50 text-emerald-700",
  expense: "bg-rose-50 text-rose-700",
  balance: "bg-blue-50 text-blue-700"
};

export default function SummaryCard({ title, amount, kind, caption }) {
  const Icon = icons[kind];
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <span className={`rounded-xl p-2 ${styles[kind]}`}><Icon size={19} /></span>
      </div>
      <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900">{formatCurrency(amount)}</p>
      <p className="mt-1 text-xs text-slate-500">{caption}</p>
    </section>
  );
}
