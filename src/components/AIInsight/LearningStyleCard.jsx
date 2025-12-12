import Skeleton from '../Skeleton/Skeleton';

export default function LearningStyleCard({ data, loading }) {
  const { primary_learning_style, secondary_learning_style, probabilities } =
    data;

  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm dark:shadow-none border border-white/40 dark:border-slate-700 col-span-1 lg:col-span-3 animate-pulse">
        {/* Title */}
        <div className="h-6 w-48 bg-slate-200 dark:bg-slate-700 rounded mb-4"></div>

        {/* Description */}
        <div className="h-4 w-72 bg-slate-200 dark:bg-slate-700 rounded mb-6"></div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Primary style */}
          <div className="p-4 border border-white/40 dark:border-slate-800 rounded-xl">
            <div className="h-3 w-24 bg-slate-200 dark:bg-slate-700 rounded mb-3"></div>
            <div className="h-7 w-20 bg-slate-200 dark:bg-slate-700 rounded"></div>
          </div>

          {/* Secondary style */}
          <div className="p-4 border border-white/40 dark:border-slate-800 rounded-xl">
            <div className="h-3 w-28 bg-slate-200 dark:bg-slate-700 rounded mb-3"></div>
            <div className="h-7 w-16 bg-slate-200 dark:bg-slate-700 rounded"></div>
          </div>

          {/* Probabilities */}
          <div className="p-4 border border-white/40 dark:border-slate-800 rounded-xl space-y-2">
            <div className="h-3 w-24 bg-slate-200 dark:bg-slate-700 rounded mb-3"></div>

            {/* Fake rows */}
            <div className="h-4 w-full bg-slate-200 dark:bg-slate-700 rounded"></div>
            <div className="h-4 w-5/6 bg-slate-200 dark:bg-slate-700 rounded"></div>
            <div className="h-4 w-4/6 bg-slate-200 dark:bg-slate-700 rounded"></div>
            <div className="h-4 w-3/6 bg-slate-200 dark:bg-slate-700 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!data)
    return (
      <div className="bg-white p-6 rounded-2xl shadow-sm text-red-500">
        Gagal memuat Learning Style.
      </div>
    );

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-md border border-white/40 dark:border-slate-700 col-span-1 lg:col-span-3">
      <h2 className="text-xl font-bold mb-3">Learning Style Insight</h2>

      <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">
        Analisis gaya belajar berdasarkan aktivitas dan pola belajar kamu.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="p-4 border border-white/40 dark:border-slate-800 rounded-xl">
          <div className="text-sm text-slate-500 dark:text-slate-600">
            Primary Style
          </div>
          <div className="text-3xl font-semibold capitalize">
            {primary_learning_style}
          </div>
        </div>

        <div className="p-4 border border-white/40 dark:border-slate-800 rounded-xl">
          <div className="text-sm text-slate-500 dark:text-slate-600">
            Secondary Style
          </div>
          <div className="text-2xl font-semibold capitalize">
            {secondary_learning_style}
          </div>
        </div>

        <div className="p-4 border border-white/40 dark:border-slate-800 rounded-xl">
          <div className="text-sm text-slate-500 dark:text-slate-600 mb-1">
            Probabilities
          </div>
          <div className="text-sm space-y-1">
            {Object.entries(probabilities).map(([key, val]) => (
              <div key={key} className="flex justify-between">
                <span className="capitalize">{key}</span>
                <span>{Math.round(val * 100)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
