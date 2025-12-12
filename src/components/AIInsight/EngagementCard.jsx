import Skeleton from '../Skeleton/Skeleton';

export default function EngagementCard({ data, loading }) {
  const engagement = data;

  const getTimeCategory = (hour) => {
    if (hour === null || hour === undefined) return '-';

    if (hour >= 5 && hour <= 11) return 'Pagi';
    if (hour >= 12 && hour <= 15) return 'Siang';
    if (hour >= 16 && hour <= 18) return 'Sore';
    if (hour >= 19 && hour <= 22) return 'Malam';

    return 'Larut malam';
  };

  const timeCategory = getTimeCategory(engagement.peak_hour);

  let level = 'Unknown';
  if (engagement.engagement_score < 30) level = 'Low';
  else if (engagement.engagement_score < 70) level = 'Medium';
  else level = 'High';

  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm dark:shadow-none border border-white/40 dark:border-slate-700 col-span-1 lg:col-span-3">
        {/* Title */}
        <Skeleton className="h-6 w-40 mb-4" />

        {/* Description */}
        <Skeleton className="h-4 w-64 mb-6" />

        {/* 3 small stat boxes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="p-4 border border-white/40 dark:border-slate-800 rounded-xl">
            <Skeleton className="h-3 w-24 mb-3" />
            <Skeleton className="h-7 w-20" />
          </div>

          <div className="p-4 border border-white/40 dark:border-slate-800 rounded-xl">
            <Skeleton className="h-3 w-28 mb-3" />
            <Skeleton className="h-7 w-16" />
          </div>

          <div className="p-4 border border-white/40 dark:border-slate-800 rounded-xl">
            <Skeleton className="h-3 w-20 mb-3" />
            <Skeleton className="h-7 w-16" />
          </div>
        </div>

        {/* Insight box */}
        <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-white/40 dark:border-slate-700">
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>
    );
  }

  if (!data)
    return (
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm dark:shadow-none border border-white/40 dark:border-slate-800 text-red-500">
        Gagal memuat Engagement Insight.
      </div>
    );

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-md dark:shadow-none border border-white/40 dark:border-slate-700 col-span-1 lg:col-span-3">
      <h2 className="text-xl font-bold mb-3">Engagement Insight</h2>

      <p className="text-slate-500 dark:text-slate-400 text-sm mb-4">
        Analisis tingkat keterlibatan belajar berdasarkan aktivitas kamu.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Level */}
        <div className="p-4 border border-white/40 dark:border-slate-800 rounded-xl">
          <div className="text-sm text-slate-500 dark:text-slate-400">
            Engagement Level
          </div>
          <div className="text-3xl font-semibold capitalize">{level}</div>
        </div>

        {/* Score */}
        <div className="p-4 border border-white/40 dark:border-slate-800 rounded-xl">
          <div className="text-sm text-slate-500 dark:text-slate-400">
            Engagement Score
          </div>
          <div className="text-3xl font-semibold">
            {Math.round(engagement.engagement_score)}%
          </div>
        </div>

        {/* Peak hour */}
        <div className="p-4 border border-white/40 dark:border-slate-800 rounded-xl">
          <div className="text-sm text-slate-500 dark:text-slate-400">
            Peak Hour
          </div>
          <div className="text-3xl font-semibold">
            {engagement.peak_hour !== null ? `${engagement.peak_hour}:00` : '-'}
          </div>
        </div>
      </div>

      {/* Kamu bisa generate insight sederhana */}
      <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-white/40 dark:border-slate-700 text-sm">
        <strong>Insight:</strong>{' '}
        {level === 'High'
          ? 'Keterlibatanmu tinggi! Pertahankan ritme belajarmu.'
          : level === 'Medium'
          ? 'Keterlibatanmu cukup baik, tapi masih bisa lebih stabil.'
          : 'Coba tingkatkan konsistensi belajar agar progres makin cepat.'}
        <> Kamu</> paling aktif belajar di waktu{' '}
        <span className="font-semibold capitalize">{timeCategory}</span>.
      </div>
    </div>
  );
}
