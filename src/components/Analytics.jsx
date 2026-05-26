import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { motion } from "framer-motion";

export default function Analytics({ transactions }) {
  const expenseData = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => {
      const existing = acc.find(item => item.name === t.category);
      if (existing) {
        existing.value += Math.abs(t.amount);
      } else {
        acc.push({ name: t.category, value: Math.abs(t.amount) });
      }
      return acc;
    }, []);

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#6366f1", "#14b8a6"];

  const summaryData = [
    {
      name: "Income",
      value: transactions.filter(t => t.type === "income").reduce((sum, t) => sum + t.amount, 0)
    },
    {
      name: "Expenses",
      value: Math.abs(transactions.filter(t => t.type === "expense").reduce((sum, t) => sum + t.amount, 0))
    }
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-6 rounded-[2rem] bg-white/90 border border-slate-200/70 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.18)] dark:bg-slate-950/90 dark:border-slate-800"
        >
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Income this month</p>
              <h3 className="mt-2 text-3xl font-bold text-emerald-600 dark:text-emerald-400">+₹{summaryData[0].value.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h3>
            </div>
            <div className="grid h-12 w-12 place-items-center rounded-3xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300">
              <div className="h-4 w-4 rounded-full bg-emerald-600/80 dark:bg-emerald-300/80" />
            </div>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">Your total income amount, visible as a quick summary before the charts.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="p-6 rounded-[2rem] bg-white/90 border border-slate-200/70 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.18)] dark:bg-slate-950/90 dark:border-slate-800"
        >
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Expenses this month</p>
              <h3 className="mt-2 text-3xl font-bold text-rose-600 dark:text-rose-400">-₹{summaryData[1].value.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h3>
            </div>
            <div className="grid h-12 w-12 place-items-center rounded-3xl bg-rose-500/10 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300">
              <div className="h-4 w-4 rounded-full bg-rose-600/80 dark:bg-rose-300/80" />
            </div>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">Your total expenses help you see where the bulk of your spending goes.</p>
        </motion.div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-6 rounded-[2rem] bg-white/90 border border-slate-200/70 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.18)] dark:bg-slate-950/90 dark:border-slate-800"
        >
          <h4 className="font-semibold mb-4 text-slate-900 dark:text-slate-100">Expenses by Category</h4>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  cursor={{ fill: "transparent" }}
                  contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)" }}
                />
                <Legend verticalAlign="bottom" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="p-6 rounded-[2rem] bg-white/90 border border-slate-200/70 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.18)] dark:bg-slate-950/90 dark:border-slate-800"
        >
          <h4 className="font-semibold mb-4 text-slate-900 dark:text-slate-100">Income vs Expenses</h4>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={summaryData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" radius={[12, 12, 0, 0]}>
                  {summaryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#ef4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
