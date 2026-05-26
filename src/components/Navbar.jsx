import { Sun, Moon, Wallet, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { logout, user } = useAuth();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const navigate = useNavigate();

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/70 bg-white/80 backdrop-blur-xl shadow-sm shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950/80">
      <div className="w-full px-4 py-4 sm:px-6 h-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-1 min-w-0 items-center gap-3">
          <div className="grid place-items-center rounded-3xl bg-gradient-to-br from-primary to-fuchsia-500 p-3 text-primary-foreground shadow-xl shadow-primary/20">
            <Wallet size={24} />
          </div>
          <div className="min-w-0">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Expense Tracker</p>
            <h1 className="text-xl font-bold text-slate-950 dark:text-white">Simplify your spending, stay on track</h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 justify-end">
          {user && (
            <div className="hidden items-center gap-3 rounded-2xl bg-slate-100 px-4 py-2 text-sm dark:bg-slate-900 sm:flex">
              <span className="text-slate-600 dark:text-slate-300">Hi, {user.name}</span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}
          <button
            onClick={toggleTheme}
            className="inline-flex h-12 items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 px-4 text-slate-700 transition hover:border-primary hover:bg-primary/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
