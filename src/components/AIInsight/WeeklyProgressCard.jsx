export default function WeeklyProgressCard({ data, loading }) {
  if (loading) {
    return (
      <div
        className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm 
      border border-white/40 dark:border-slate-700 animate-pulse"
      >
        {/* Title */}
        <div className="h-5 w-44 bg-slate-200 dark:bg-slate-700 rounded mb-4"></div>

        {/* Predicted Change */}
        <div className="h-4 w-36 bg-slate-200 dark:bg-slate-700 rounded mb-3"></div>

        {/* Level */}
        <div className="h-4 w-28 bg-slate-200 dark:bg-slate-700 rounded mb-4"></div>

        {/* Feedback box */}
        <div
          className="bg-slate-50 dark:bg-slate-800 border border-white/40 
        dark:border-slate-700 p-4 rounded-xl space-y-3"
        >
          <div className="h-3 w-full bg-slate-200 dark:bg-slate-700 rounded"></div>
          <div className="h-3 w-10/12 bg-slate-200 dark:bg-slate-700 rounded"></div>
          <div className="h-3 w-9/12 bg-slate-200 dark:bg-slate-700 rounded"></div>
        </div>
      </div>
    );
  }

  if (!data)
    return (
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm text-red-500">
        Gagal memuat Weekly Progress.
      </div>
    );

  return (
    <div
      className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-md 
    border border-white/40 dark:border-slate-700"
    >
      <h2 className="text-lg font-semibold mb-2">AI Weekly Progress</h2>

      <div className="text-base mb-1">
        <span className="font-semibold">Predicted Change:</span>{' '}
        {data.predicted_progress?.toFixed(1)}
      </div>

      <div className="text-slate-500 dark:text-slate-400 mb-3">
        Level:{' '}
        <span className="capitalize font-medium">{data.progress_level}</span>
      </div>

      <div
        className="bg-slate-50 dark:bg-slate-800 border border-white/40 
      dark:border-slate-700 p-4 rounded-xl text-slate-700 dark:text-slate-300"
      >
        {data.feedback}
      </div>
    </div>
  );
}
