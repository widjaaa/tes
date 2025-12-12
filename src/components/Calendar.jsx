import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function Calendar({ schedule = [], onSelectDay }) {
  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const firstDay = new Date(currentYear, currentMonth, 1);
  const firstWeekDay = firstDay.getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const scheduleDates = schedule.map(
    (s) => new Date(s.schedule_date).toISOString().split('T')[0]
  );

  const weeks = [];
  let currentWeek = [];

  // Padding sebelum tanggal 1
  for (let i = 0; i < firstWeekDay; i++) {
    currentWeek.push(null);
  }

  // Generate tanggal
  for (let day = 1; day <= daysInMonth; day++) {
    currentWeek.push(day);

    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push(null);
    weeks.push(currentWeek);
  }

  const goPrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const formatDate = (d) => d.toISOString().split('T')[0];

  const todayString = formatDate(today);

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm p-4">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <button
          className="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded hover:bg-slate-200 dark:hover:bg-slate-600"
          onClick={goPrevMonth}
        >
          <ArrowLeft />
        </button>

        <h2 className="font-semibold">
          {new Date(currentYear, currentMonth).toLocaleString('en-US', {
            month: 'long',
            year: 'numeric',
          })}
        </h2>

        <button
          className="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded hover:bg-slate-200 dark:hover:bg-slate-600"
          onClick={goNextMonth}
        >
          <ArrowRight />
        </button>
      </div>

      {/* DAYS HEADER */}
      <div className="grid grid-cols-7 text-center text-xs text-slate-500 dark:text-slate-400 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>

      {/* CALENDAR GRID */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {weeks.flat().map((day, index) => {
          if (day === null) return <div key={index} className="h-10"></div>;

          const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(
            2,
            '0'
          )}-${String(day).padStart(2, '0')}`;

          const isToday = dateStr === todayString;
          const hasSchedule = scheduleDates.includes(dateStr);

          return (
            <button
              key={index}
              onClick={() => onSelectDay?.(dateStr)}
              className={`
                h-10 flex items-center justify-center rounded-lg text-sm transition
                ${
                  isToday
                    ? 'bg-blue-600 dark:bg-blue-700 text-white font-bold'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-700'
                }
                ${hasSchedule ? 'border border-blue-400 dark:border-blue-600' : ''}
              `}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
