/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { studyScheduleService } from '../services/studyScheduleService';
import { Menu, Moon, Sun } from 'lucide-react';
import { ArrowLeft } from 'lucide-react';
import { useTheme } from '../context/UseTheme';

import Sidebar from '../components/Sidebar';
import Calendar from '../components/Calendar';
import CalendarSkeleton from '../components/Skeleton/CalendarSkeleton';

export default function Schedule() {
  const navigate = useNavigate();

  const [schedule, setSchedule] = useState([]);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [filteredSessions, setFilteredSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    async function loadSchedule() {
      try {
        const res = await studyScheduleService.getSchedule();
        const data = res.data;

        setSchedule(data.schedule);
        applyFilter(data.schedule, selectedDate);
      } catch (err) {
        console.error('Gagal load schedule:', err);
      }

      setLoading(false);
    }

    loadSchedule();
    document.title = 'Schedule | AI Learning Insight';
  }, []);

  const applyFilter = (list, dateStr) => {
    const result = list.filter((s) => {
      const d = new Date(s.schedule_date).toISOString().split('T')[0];
      return d === dateStr;
    });
    setFilteredSessions(result);
  };

  const handleSelectDay = (date) => {
    setSelectedDate(date);
    applyFilter(schedule, date);
  };

  const isToday = selectedDate === new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 font-sans overflow-y-scroll">
      <div className="max-w-full grid lg:max-w-[1200px] lg:mx-auto lg:grid lg:grid-cols-12 lg:gap-6">
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

        <main className="lg:col-span-9 space-y-4 lg:space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6 lg:mb-8 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-4 rounded-2xl border border-white/50 dark:border-slate-700 shadow-sm sticky top-0 z-20">
            <h1 className="text-xl sm:text-2xl font-bold">Study Schedule</h1>

            <div className="flex items-center justify-center gap-4">
              {loading ? (
                <div className="h-10 w-48 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse"></div>
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Keep your study routine consistent
                </p>
              )}

              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 active:scale-95 transition-all"
              >
                {isDark ? (
                  <Moon className="w-5 h-5 text-white" />
                ) : (
                  <Sun className="w-5 h-5 text-yellow-400" />
                )}
              </button>

              <button
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-2 rounded-xl bg-white dark:bg-slate-800 shadow hover:bg-gray-100 dark:hover:bg-slate-700 active:scale-95 transition-all"
              >
                <Menu className="w-5 h-5 text-slate-700 dark:text-white" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Calendar */}
            <div className="lg:col-span-2">
              {loading ? (
                <CalendarSkeleton />
              ) : (
                <Calendar schedule={schedule} onSelectDay={handleSelectDay} />
              )}
            </div>

            {/* Sessions */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm border border-slate-200 dark:border-slate-700 space-y-4">
                <h2 className="font-semibold">
                  {isToday ? "Today's Sessions" : `Sessions on ${selectedDate}`}
                </h2>

                {loading ? (
                  <>
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div
                        key={i}
                        className="p-4 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse"
                      >
                        <div className="h-4 w-32 bg-slate-300 dark:bg-slate-600 rounded mb-2"></div>
                        <div className="h-3 w-20 bg-slate-300 dark:bg-slate-600 rounded"></div>
                      </div>
                    ))}
                  </>
                ) : filteredSessions.length === 0 ? (
                  <p className="text-xs text-slate-400 dark:text-slate-500">
                    No sessions today.
                  </p>
                ) : (
                  filteredSessions.map((s) => (
                    <div
                      key={s.id}
                      className="p-3 rounded-lg border border-slate-200 dark:border-slate-700"
                    >
                      <div className="font-medium text-sm">{s.title}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {s.start_time.slice(0, 5)} - {s.end_time.slice(0, 5)}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Back button */}
          <div className="flex justify-center pt-4">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 px-4 py-2 text-sm bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition rounded-lg border border-slate-300 dark:border-slate-600"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
