import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function RecentClasses({ classes = [] }) {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between">
        <div className="font-semibold">Recent enrolled classes</div>
        <div className="text-sm text-slate-400 dark:text-slate-500">All ▾</div>
      </div>

      <div className="mt-4 space-y-3 overflow-y-auto flex-1 pr-1">
        {classes.map((c) => (
          <div
            key={c.id}
            onClick={() => navigate('/classes')}
            className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition"
          >
            <div>
              <div className="font-medium">{c.title}</div>
              <div className="text-xs text-slate-400 dark:text-slate-500">
                {c.hours} • {c.lessons} Lessons • Assignments
              </div>
            </div>
            <div className="text-sm px-3 py-1 bg-slate-50 dark:bg-slate-800 rounded-lg">Open</div>
          </div>
        ))}
      </div>
    </div>
  );
}
