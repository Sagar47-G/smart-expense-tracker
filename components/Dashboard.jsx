"use client";

import { useMemo } from "react";
import SummaryCard from "./SummaryCard";
import SpendingChart from "./SpendingChart";
import TransactionList from "./TransactionList";
import AIInsights from "./AIInsights";

export default function Dashboard({ transactions, onEdit, onDelete }) {
  const totals = useMemo(() => transactions.reduce((acc, item) => {
    acc[item.type] += Number(item.amount);
    return acc;
  }, { income: 0, expense: 0 }), [transactions]);
  const balance = totals.income - totals.expense;

  return <div className="space-y-6">
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <SummaryCard title="Total income" amount={totals.income} kind="income" caption="Money coming in" />
      <SummaryCard title="Total expenses" amount={totals.expense} kind="expense" caption="Money going out" />
      <SummaryCard title="Available balance" amount={balance} kind="balance" caption={balance < 0 ? "Expenses exceed income" : "Income minus expenses"} />
    </div>
    <AIInsights transactions={transactions} />
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <SpendingChart transactions={transactions} />
      <TransactionList transactions={transactions} onEdit={onEdit} onDelete={onDelete} />
    </div>
  </div>;
}
