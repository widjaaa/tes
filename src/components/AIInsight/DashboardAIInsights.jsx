import React, { useEffect, useState } from 'react';
import { fetchInsight } from '../../services/aiService';

import LearningStyleCard from './LearningStyleCard';
import WeeklyProgressCard from './WeeklyProgressCard';
import MotivationLetterCard from './MotivationLetterCard';
import EngagementCard from './EngagementCard';

export default function DashboardAIInsights() {
  const [insight, setInsight] = useState(null);
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem('userId');

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const res = await fetchInsight(userId);
      setInsight(res.data);
    } catch (err) {
      console.error('Failed load insight:', err);
    } finally {
      setLoading(false);
    }
  }

  if (loading)
    return (
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200
          dark:border-slate-800 animate-pulse space-y-4"
          >
            {/* Title Skeleton */}
            <div className="h-5 w-40 bg-slate-200 dark:bg-slate-700 rounded"></div>

            {/* Subtitle / Small text */}
            <div className="h-3 w-24 bg-slate-200 dark:bg-slate-700 rounded"></div>

            {/* Content block */}
            <div className="space-y-3">
              <div className="h-3 w-full bg-slate-200 dark:bg-slate-700 rounded"></div>
              <div className="h-3 w-5/6 bg-slate-200 dark:bg-slate-700 rounded"></div>
              <div className="h-3 w-4/6 bg-slate-200 dark:bg-slate-700 rounded"></div>
            </div>

            {/* Footer block */}
            <div className="h-10 w-full bg-slate-200 dark:bg-slate-700 rounded-xl"></div>
          </div>
        ))}
      </section>
    );

  if (!insight)
    return (
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm text-red-500">
        Gagal memuat AI Insights.
      </div>
    );

  const { learningStyle, engagement, motivationalLetter, progressWeekly } =
    insight;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
      <LearningStyleCard data={learningStyle} loading={loading} />
      <WeeklyProgressCard data={progressWeekly} loading={loading} />
      <MotivationLetterCard data={motivationalLetter} loading={loading} />
      <EngagementCard data={engagement} loading={loading} />
    </section>
  );
}
