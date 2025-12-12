export default function CalendarSkeleton() {
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm p-4 animate-pulse">
      {/* Header skeleton */}
      <div className="flex justify-between items-center mb-4">
        <div className="h-8 w-10 bg-slate-200 dark:bg-slate-700 rounded-lg" />
        <div className="h-6 w-40 bg-slate-200 dark:bg-slate-700 rounded-lg" />
        <div className="h-8 w-10 bg-slate-200 dark:bg-slate-700 rounded-lg" />
      </div>

      {/* Days header */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="h-4 bg-slate-200 dark:bg-slate-700 rounded" />
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: 35 }).map((_, i) => (
          <div
            key={i}
            className="h-10 bg-slate-200 dark:bg-slate-700 rounded-lg"
          />
        ))}
      </div>
    </div>
  );
}
