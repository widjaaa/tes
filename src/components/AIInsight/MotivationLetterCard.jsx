import Skeleton from '../Skeleton/Skeleton';

export default function MotivationLetterCard({ data, loading }) {
  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-white/40 dark:border-slate-700 lg:col-span-2 animate-pulse">
        {/* Title */}
        <div className="h-6 w-48 bg-slate-200 dark:bg-slate-700 rounded mb-5"></div>

        {/* Predicted Score */}
        <div className="h-4 w-40 bg-slate-200 dark:bg-slate-700 rounded mb-3"></div>

        {/* Engagement Level */}
        <div className="h-4 w-52 bg-slate-200 dark:bg-slate-700 rounded mb-5"></div>

        {/* Feedback box */}
        <div className="bg-slate-50 dark:bg-slate-800 border border-white/40 dark:border-slate-700 p-4 rounded-xl space-y-3">
          <div className="h-4 w-full bg-slate-200 dark:bg-slate-700 rounded"></div>
          <div className="h-4 w-11/12 bg-slate-200 dark:bg-slate-700 rounded"></div>
          <div className="h-4 w-10/12 bg-slate-200 dark:bg-slate-700 rounded"></div>
          <div className="h-4 w-9/12 bg-slate-200 dark:bg-slate-700 rounded"></div>
        </div>
      </div>
    );
  }

  if (!data)
    return (
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm text-red-500 dark:text-red-400">
        Gagal memuat feedback AI.
      </div>
    );

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-md border border-white/40 dark:border-slate-700 lg:col-span-2">
      <h2 className="text-xl font-bold mb-3">AI Motivational Feedback</h2>

      <div className="text-lg mb-1">
        <span className="font-semibold">Predicted Score:</span>{' '}
        {data.predicted_score?.toFixed(1)}
      </div>

      <div className="text-slate-500 dark:text-slate-400 mb-3">
        Engagement Level:{' '}
        <span className="capitalize font-medium">{data.engagement_level}</span>
      </div>

      <div className="bg-slate-50 dark:bg-slate-800 border border-white/40 dark:border-slate-700 p-4 rounded-xl text-slate-700 dark:text-slate-300">
        {data.feedback}
      </div>
    </div>
  );
}
