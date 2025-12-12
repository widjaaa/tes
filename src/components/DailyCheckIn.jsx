import React from 'react';
import dayjs from 'dayjs';

export default function DailyCheckIn({
  days = [],
  todayChecked,
  onCheckToday,
}) {
  const today = dayjs();

  const daysInMonth = today.daysInMonth();
  const startDay = today.startOf('month').day();

  // generate kalender
  const calendar = [];
  for (let i = 0; i < startDay; i++) calendar.push(null);
  for (let i = 1; i <= daysInMonth; i++) calendar.push(i);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm dark:shadow-none border border-white/40 dark:border-slate-800 w-full">
      <div className="font-semibold mb-3 text-base sm:text-lg">
        Daily Check-in — {today.format('MMMM YYYY')}
      </div>

      {/* Header hari */}
      <div className="grid grid-cols-7 text-center text-[10px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
        <div>Sun</div>
        <div>Mon</div>
        <div>Tue</div>
        <div>Wed</div>
        <div>Thu</div>
        <div>Fri</div>
        <div>Sat</div>
      </div>

      {/* Grid tanggal */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {calendar.map((day, i) => {
          if (!day) return <div key={i}></div>;

          const dateStr =
            today.format('YYYY-MM') + '-' + String(day).padStart(2, '0');

          const isToday = today.format('YYYY-MM-DD') === dateStr;
          const isChecked = days.includes(dateStr);
          const isPast = dateStr < today.format('YYYY-MM-DD');
          return (
            <button
              key={i}
              onClick={() => isToday && !todayChecked && onCheckToday()}
              disabled={!isToday || todayChecked}
              className={`
                flex items-center justify-center rounded-lg select-none
                text-[10px] sm:text-sm h-8 sm:h-10 transition

                ${!isToday ? 'cursor-default' : ''}
                ${isToday ? 'border border-blue-400 dark:border-blue-600 bg-blue-50 dark:bg-blue-900' : ''}

                ${
                  isChecked
                    ? 'bg-green-500 dark:bg-green-600 text-white shadow-md scale-105'
                    : isPast
                    ? 'bg-red-500 dark:bg-red-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800'
                }
              `}
            >
              {day}
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
        {days.length > 0
          ? `✅ Kamu sudah check-in di ${days.length} hari bulan ini.`
          : 'Belum ada check-in bulan ini.'}
      </p>
    </div>
  );
}
