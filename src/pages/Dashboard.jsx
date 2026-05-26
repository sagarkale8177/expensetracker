import { useState, useMemo } from "react";
import { Wallet, TrendingUp, TrendingDown, LayoutDashboard, ListFilter, PieChart as PieIcon, Plus, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import Analytics from "../components/Analytics";
import { useAuth } from "../context/AuthContext";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { cn } from "../utils/utils";

export default function Dashboard() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useLocalStorage("transactions", []);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const stats = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);
    const expense = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);
    const balance = income + expense;

    return { income, expense: Math.abs(expense), balance };
  }, [transactions]);

  const handleAddTransaction = (data) => {
    if (editingTransaction) {
      setTransactions(transactions.map((t) => (t.id === data.id ? data : t)));
      setEditingTransaction(null);
    } else {
      setTransactions([data, ...transactions]);
    }
    setIsFormOpen(false);
  };

  const handleDeleteTransaction = (id) => {
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      setTransactions(transactions.filter((t) => t.id !== id));
    }
  };

  const handleEditClick = (transaction) => {
    setEditingTransaction(transaction);
    setIsFormOpen(true);
  };

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <Navbar />

      <main className="w-full px-4 py-8 sm:px-6">
        <section className="mb-10 overflow-hidden rounded-[2rem] border border-primary/10 bg-primary/5 p-6 sm:p-8 shadow-[0_35px_80px_-40px_rgba(59,130,246,0.45)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/70">
          <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr] lg:items-center">
            <div className="space-y-4 min-w-0">
              <p className="inline-flex rounded-full bg-primary/20 px-4 py-1 text-sm font-semibold text-primary">Your daily finance hub</p>
              <h1 className="text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
                Hi {user?.name ?? "there"}, your money story starts here.
              </h1>
              <p className="max-w-2xl text-base text-slate-600 dark:text-slate-300">
                Track income, manage spending, and keep your budget calm with a dashboard that feels easy and welcoming.
              </p>
              <div className="flex flex-wrap gap-3 text-sm text-slate-500 dark:text-slate-400">
                <span className="rounded-full bg-white/80 px-3 py-1 shadow-sm dark:bg-slate-900/70">{transactions.length} {transactions.length === 1 ? "transaction" : "transactions"} saved</span>
                <span className="rounded-full bg-white/80 px-3 py-1 shadow-sm dark:bg-slate-900/70">Balance ₹{stats.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.75rem] border border-white/70 bg-white/90 p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900/90">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Pocket Balance</p>
                <p className="mt-4 text-3xl font-bold text-slate-950 dark:text-white">₹{stats.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">This is your current available balance.</p>
              </div>
              <div className="rounded-[1.75rem] border border-white/70 bg-white/90 p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900/90">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Income</p>
                <p className="mt-4 text-3xl font-bold text-emerald-600 dark:text-emerald-400">+₹{stats.income.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Your incoming cash for this period.</p>
              </div>
              <div className="rounded-[1.75rem] border border-white/70 bg-white/90 p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900/90 sm:col-span-2">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Expenses</p>
                <p className="mt-4 text-3xl font-bold text-rose-600 dark:text-rose-400">-₹{stats.expense.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Total spending across categories.</p>
              </div>
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 mb-8 overflow-x-auto rounded-3xl border border-slate-200/80 bg-white/80 p-2 shadow-sm shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950/70">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={cn(
              "flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition-all whitespace-nowrap shadow-sm",
              activeTab === "dashboard"
                ? "bg-primary text-primary-foreground shadow-primary/20"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            )}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab("transactions")}
            className={cn(
              "flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition-all whitespace-nowrap shadow-sm",
              activeTab === "transactions"
                ? "bg-primary text-primary-foreground shadow-primary/20"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            )}
          >
            <ListFilter size={18} />
            Transactions
          </button>
          <button
            onClick={() => setActiveTab("analytics")}
            className={cn(
              "flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition-all whitespace-nowrap shadow-sm",
              activeTab === "analytics"
                ? "bg-primary text-primary-foreground shadow-primary/20"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            )}
          >
            <PieIcon size={18} />
            Analytics
          </button>
        </div>

        {activeTab === "dashboard" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard
                title="Total Balance"
                amount={stats.balance}
                icon={Wallet}
                className="md:col-span-1"
              />
              <StatCard
                title="Total Income"
                amount={stats.income}
                icon={TrendingUp}
                className="text-emerald-500"
              />
              <StatCard
                title="Total Expenses"
                amount={stats.expense}
                icon={TrendingDown}
                className="text-rose-500"
              />
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold">Recent Transactions</h2>
                  <button
                    onClick={() => setActiveTab("transactions")}
                    className="text-sm text-primary hover:underline font-medium"
                  >
                    View All
                  </button>
                </div>
                <TransactionList
                  transactions={transactions.slice(0, 5)}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteTransaction}
                />
              </div>

              <div className="space-y-6">
                <div className="p-6 rounded-3xl bg-gradient-to-b from-primary/10 to-white border border-primary/10 shadow-sm dark:from-slate-900/60 dark:to-slate-950/80 dark:border-slate-800">
                  <h3 className="text-lg font-bold mb-2">Quick Add</h3>
                  <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">Record income or expense in seconds and keep your plan up to date.</p>
                  <TransactionForm onSubmit={handleAddTransaction} />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "transactions" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">All Transactions</h2>
              <button
                onClick={() => {
                  setEditingTransaction(null);
                  setIsFormOpen(true);
                }}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:opacity-90"
              >
                <Plus size={18} />
                Add Transaction
              </button>
            </div>
            <TransactionList
              transactions={transactions}
              onEdit={handleEditClick}
              onDelete={handleDeleteTransaction}
            />
          </div>
        )}

        {activeTab === "analytics" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold mb-8">Financial Analytics</h2>
            {transactions.length > 0 ? (
              <Analytics transactions={transactions} />
            ) : (
              <div className="text-center py-20 bg-muted/50 rounded-3xl">
                <p className="text-muted-foreground">Add some transactions to see analytics!</p>
              </div>
            )}
          </div>
        )}
      </main>

      <AnimatePresence>
        {isFormOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFormOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md p-8 rounded-3xl bg-card border shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">
                  {editingTransaction ? "Edit Transaction" : "New Transaction"}
                </h3>
                <button
                  onClick={() => setIsFormOpen(false)}
                  className="p-2 rounded-full hover:bg-muted transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <TransactionForm
                initialData={editingTransaction}
                onSubmit={handleAddTransaction}
                onCancel={() => setIsFormOpen(false)}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
