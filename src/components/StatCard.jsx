import React from "react";

export default function StatCard({ title, value, children }) {
  return (
    <div className="bg-white dark:bg-slate-900 border border-white/40 dark:border-slate-700 rounded-2xl p-3 lg:p-4 shadow-sm w-full">
      <div className="text-xs lg:text-sm text-slate-500 dark:text-slate-400">{title}</div>
      <div className="mt-2 flex items-center justify-between">
        <div className="text-lg lg:text-2xl font-semibold">{value}</div>
        <div className="text-xs text-slate-400 dark:text-slate-600">{children}</div>
      </div>
    </div>
  );
}
