import React from 'react';

export default function StudySchedule({ days = [] }) {
  return (
    <div>
      <div className="font-semibold">Study Schedule</div>
      <div className="mt-3 text-sm text-slate-500 dark:text-slate-400 max-h-56 overflow-y-auto pr-1">
        {days.length === 0 ? (
          'No schedule'
        ) : (
          <ul className="list-disc pl-5 space-y-1">
            {days.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        )}
      </div>
      <div className="mt-4 text-xs text-slate-400 dark:text-slate-600">
        Keep your study schedule to maintain streak and progress
      </div>
    </div>
  );
}
