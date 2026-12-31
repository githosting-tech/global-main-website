"use client";

import { createContext, useContext, useState, useCallback, useSyncExternalStore } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

const AdminContext = createContext({
  theme: "dark",
  toggleTheme: () => {},
  showToast: () => {},
  user: null,
});

function subscribeTheme(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener("bgiem-theme-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("bgiem-theme-change", callback);
  };
}

function getThemeSnapshot() {
  try {
    const saved = localStorage.getItem("bgiem_admin_theme");
    return saved === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function AdminProvider({ children, user }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    () => "dark"
  );
  const [toasts, setToasts] = useState([]);

  const toggleTheme = useCallback(() => {
    const next = getThemeSnapshot() === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("bgiem_admin_theme", next);
      window.dispatchEvent(new Event("bgiem-theme-change"));
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const showToast = useCallback((message, type = "success") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <AdminContext.Provider value={{ theme, toggleTheme, showToast, user }}>
      <div className={theme === "dark" ? "admin-dark" : "admin-light"}>
        {children}
      </div>

      {/* Toast Notifications */}
      {toasts.length > 0 && (
        <div
          className="fixed bottom-4 right-4 z-[120] flex flex-col gap-2 max-w-sm w-[calc(100%-2rem)] sm:w-auto pointer-events-none"
          aria-live="polite"
        >
          {toasts.map((t) => {
            const Icon =
              t.type === "error"
                ? AlertCircle
                : t.type === "info"
                ? Info
                : CheckCircle2;
            const tone =
              t.type === "error"
                ? "border-rose-500/40 bg-rose-950/95 text-rose-100"
                : t.type === "info"
                ? "border-cyan-500/40 bg-slate-900/95 text-cyan-100"
                : "border-emerald-500/40 bg-emerald-950/95 text-emerald-100";

            return (
              <div
                key={t.id}
                className={`pointer-events-auto flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium shadow-2xl backdrop-blur-xl ${tone}`}
              >
                <Icon className="h-4 w-4 shrink-0 mt-0.5" />
                <span className="flex-1">{t.message}</span>
                <button
                  type="button"
                  onClick={() => dismissToast(t.id)}
                  className="opacity-70 hover:opacity-100 cursor-pointer"
                  aria-label="Dismiss notification"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  return useContext(AdminContext);
}

