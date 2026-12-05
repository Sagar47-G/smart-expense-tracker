import "./globals.css";
import { ExpenseProvider } from "../context/ExpenseContext";

export const metadata = {
  title: "Smart Expense Tracker",
  description: "Track your income, expenses, and get AI-powered saving insights."
};

export default function RootLayout({ children }) {
  return <html lang="en"><body><ExpenseProvider>{children}</ExpenseProvider></body></html>;
}
