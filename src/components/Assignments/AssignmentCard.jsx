import React from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/id';
dayjs.locale('id');

export default function AssignmentCard({ assignment }) {
  const statusColor = {
    completed:
      'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
    pending:
      'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
    review: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  };

  return (
    <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition">
      {/* Title */}
      <div className="font-semibold text-base mb-1">{assignment.title}</div>
      <p className="text-xs text-slate-500 dark:text-slate-600 mb-3">
        {assignment.description}
      </p>

      {/* Status */}
      <span
        className={`px-2 py-1.5 text-[10px] rounded-lg ${
          statusColor[assignment.status]
        }`}
      >
        {assignment.status.toUpperCase()}
      </span>

      {/* Progress Bar */}
      {assignment.status === 'pending' && (
        <div className="mt-3">
          <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 dark:bg-blue-400"
              style={{ width: `${assignment.progress}%` }}
            ></div>
          </div>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
            {assignment.progress}% completed
          </p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between text-xs">
        <p className="text-slate-500 dark:text-slate-400">
          Deadline: {dayjs(assignment.deadline).format('DD MMMM YYYY')}
        </p>
        <button className="px-3 py-1 bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white rounded-lg text-xs">
          {assignment.status === 'completed' ? 'Review' : 'Open'}
        </button>
      </div>
    </div>
  );
}
