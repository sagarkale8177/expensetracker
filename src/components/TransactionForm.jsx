import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Save } from "lucide-react";
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from "../data/categories";
import { cn } from "../utils/utils";

export default function TransactionForm({ onSubmit, initialData, onCancel }) {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: "",
    date: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        amount: Math.abs(initialData.amount).toString(),
      });
    }
  }, [initialData]);

  const categories = formData.type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.amount || !formData.category || !formData.date) return;

    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) return;

    onSubmit({
      ...formData,
      id: initialData?.id || Date.now(),
      amount: formData.type === "expense" ? -amount : amount,
    });

    if (!initialData) {
      setFormData({
        title: "",
        amount: "",
        type: "expense",
        category: "",
        date: new Date().toISOString().split("T")[0],
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="text-sm text-slate-500 dark:text-slate-400">Choose income or expense, then add the details for a quick entry.</p>
      <div className="grid grid-cols-2 gap-2 p-1 bg-muted rounded-full shadow-sm">
        <button
          type="button"
          onClick={() => setFormData({ ...formData, type: "expense", category: "" })}
          className={cn(
            "flex items-center justify-center rounded-full py-3 px-4 text-sm font-semibold transition-all",
            formData.type === "expense"
              ? "bg-rose-500/10 text-rose-600 shadow-sm"
              : "text-slate-500 hover:text-slate-700 dark:text-slate-300 dark:hover:text-white"
          )}
        >
          Expense
        </button>
        <button
          type="button"
          onClick={() => setFormData({ ...formData, type: "income", category: "" })}
          className={cn(
            "flex items-center justify-center rounded-full py-3 px-4 text-sm font-semibold transition-all",
            formData.type === "income"
              ? "bg-emerald-500/10 text-emerald-600 shadow-sm"
              : "text-slate-500 hover:text-slate-700 dark:text-slate-300 dark:hover:text-white"
          )}
        >
          Income
        </button>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Title</label>
        <input
          type="text"
          required
          placeholder="Rent, Groceries, Salary..."
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="w-full p-3 rounded-3xl border border-slate-200 bg-white/90 shadow-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all dark:border-slate-800 dark:bg-slate-950/70"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium">Amount</label>
          <input
            type="number"
            step="0.01"
            required
            min="0.01"
            placeholder="0.00"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            className="w-full p-3 rounded-3xl border border-slate-200 bg-white/90 shadow-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all dark:border-slate-800 dark:bg-slate-950/70"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Date</label>
          <input
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full p-3 rounded-3xl border border-slate-200 bg-white/90 shadow-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all dark:border-slate-800 dark:bg-slate-950/70"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Category</label>
        <select
          required
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          className="w-full p-3 rounded-3xl border border-slate-200 bg-white/90 shadow-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all dark:border-slate-800 dark:bg-slate-950/70"
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        {!initialData && (
          <button
            type="button"
            onClick={() => setFormData({
              title: "",
              amount: "",
              type: "expense",
              category: "",
              date: new Date().toISOString().split("T")[0],
            })}
            className="flex-1 py-3 px-4 rounded-3xl border border-slate-200 bg-slate-50 text-slate-700 font-medium hover:bg-slate-100 transition-all dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Clear fields
          </button>
        )}
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-3 px-4 rounded-3xl border border-slate-200 bg-slate-50 text-slate-700 font-medium hover:bg-slate-100 transition-all dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Discard
          </button>
        )}
        <button
          type="submit"
          className="flex-[2] py-3 px-4 rounded-3xl bg-primary text-primary-foreground font-semibold hover:opacity-95 transition-all shadow-lg flex items-center justify-center gap-2"
        >
          {initialData ? <Save size={18} /> : <Plus size={18} />}
          {initialData ? "Update" : "Add Transaction"}
        </button>
      </div>
    </form>
  );
}
