import React from "react";

export default function AssignmentFilter({ filter, setFilter }) {
  const categories = ["all", "completed", "pending", "review"];

  return (
    <div className="flex flex-wrap gap-2 text-xs sm:text-sm mb-1">
      {categories.map((item) => {
        const isActive = filter === item;
        return (
          <button
          key={item}
          onClick={() => setFilter(item)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
          isActive
           ? "bg-blue-600 dark:bg-blue-600 text-white dark:shadow-none border border-blue-700 dark:border-blue-700 hover:bg-blue-700 dark:hover:bg-blue-500 shadow-lg" // Style saat Aktif
           : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
        }`}
        >
          {item.charAt(0).toUpperCase() + item.slice(1)}
        </button>
        );
      })} 
    </div>
  );
}
