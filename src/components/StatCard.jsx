import { motion } from "framer-motion";
import { cn } from "../utils/utils";

export default function StatCard({ title, amount, icon: Icon, trend, className }) {
  const isNegative = amount < 0;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "p-6 rounded-[1.75rem] bg-gradient-to-br from-white to-slate-50 border border-slate-200/70 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.18)] transition-transform duration-300 hover:-translate-y-1 flex items-center justify-between gap-4 dark:from-slate-950/90 dark:to-slate-900/90 dark:border-slate-800",
        className
      )}
    >
      <div>
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <h3 className="text-2xl font-bold mt-1">
          {amount < 0 ? "-" : ""}₹{Math.abs(amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </h3>
        {trend && (
          <p className={cn("text-xs mt-2 font-medium", trend > 0 ? "text-emerald-500" : "text-rose-500")}>
            {trend > 0 ? "+" : ""}{trend}% from last month
          </p>
        )}
      </div>
      <div className={cn("grid h-14 w-14 place-items-center rounded-3xl bg-primary/10 text-primary shadow-sm")}>
        <Icon size={24} />
      </div>
    </motion.div>
  );
}
