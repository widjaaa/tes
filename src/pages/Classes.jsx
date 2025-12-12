import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { classesService } from '../services/classesService';
import { Menu, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/UseTheme';
import Sidebar from '../components/Sidebar';
import dayjs from 'dayjs';
import 'dayjs/locale/id';
dayjs.locale('id');

export default function ClassesPage() {
  const navigate = useNavigate();
  const [classes, setClasses] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    async function load() {
      try {
        const res = await classesService.getAll();
        setClasses(res.data || []);
      } catch (err) {
        console.error('Error load classes:', err);
        setClasses([]);
      }
      setLoading(false);
    }

    load();
    document.title = 'Classes | AI Learning Insight';
  }, []);

  const filtered = classes.filter((c) => {
    return (
      c.title?.toLowerCase().includes(search.toLowerCase()) ||
      c.course_name?.toLowerCase().includes(search.toLowerCase())
    );
  });


  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 font-sans overflow-y-scroll">
      <div className="max-w-full grid lg:max-w-[1200px] lg:mx-auto lg:grid lg:grid-cols-12 lg:gap-6">
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
        <main className="lg:col-span-9 space-y-4 lg:space-y-6">
          {loading ? (
            <>
              {/* HEADER SKELETON */}
              <div className="flex items-center justify-between mb-6 lg:mb-8 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-4 rounded-2xl border border-white/40 dark:border-slate-700 shadow-sm sticky top-0 z-20 animate-pulse">
                <div className="h-6 w-32 bg-slate-300 dark:bg-slate-700 rounded"></div>

                <div className="flex items-center gap-3">
                  <div className="h-4 w-40 bg-slate-300 dark:bg-slate-700 rounded"></div>
                  <div className="h-8 w-8 bg-slate-300 dark:bg-slate-700 rounded-xl"></div>
                  <div className="h-8 w-8 bg-slate-300 dark:bg-slate-700 rounded-xl"></div>
                </div>
              </div>

              {/* FILTER BAR SKELETON */}
              <div className="flex justify-end gap-2 mb-6 animate-pulse">
                <div className="h-10 w-full sm:w-64 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
              </div>

              {/* CLASS LIST SKELETON */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 animate-pulse space-y-3"
                  >
                    <div className="h-4 w-32 bg-slate-300 dark:bg-slate-700 rounded"></div>
                    <div className="h-3 w-24 bg-slate-300 dark:bg-slate-700 rounded"></div>
                    <div className="h-8 w-full bg-slate-300 dark:bg-slate-700 rounded-lg mt-4"></div>
                  </div>
                ))}
              </div>

              {/* BACK BUTTON SKELETON */}
              <div className="flex justify-center pt-8">
                <div className="h-10 w-48 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
              </div>
            </>
          ) : (
            <>
              {/* HEADER */}
              <div className="flex items-center justify-between mb-6 lg:mb-8 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-4 rounded-2xl border border-white/50 dark:border-slate-700 shadow-sm sticky top-0 z-20">
                <h1 className="text-xl sm:text-2xl font-bold">My Classes</h1>
                <div className="flex justify-center items-center gap-4">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Your enrolled learning courses
                  </p>
                  <button
                    onClick={toggleTheme}
                    className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 active:scale-95 transition-all duration-200"
                  >
                    {isDark ? <Moon /> : <Sun className="text-yellow-400" />}
                  </button>

                  <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="lg:hidden p-2 rounded-xl bg-white dark:bg-slate-800 shadow hover:bg-gray-100 dark:hover:bg-slate-700 transition-all"
                  >
                    <Menu className="w-5 h-5 text-slate-700 dark:text-white" />
                  </button>
                </div>
              </div>

              {/* SEARCH */}
              <div className="flex justify-end mb-6">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search classes..."
                  className="px-3 py-2 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 border rounded-lg text-sm w-full sm:w-64"
                />
              </div>

              {/* CLASS LIST */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filtered.length > 0 ? (
                  filtered.map((c) => (
                    <div
                      key={c.id}
                      className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4 shadow-sm hover:shadow-md transition"
                    >
                      <div className="flex justify-between items-start">
                        <h2 className="font-semibold pr-2">{c.title}</h2>
                        <span className="text-[10px] px-2 py-1 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-400">
                          {c.course_name || 'Course'}
                        </span>
                      </div>

                      <div className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                        {dayjs(c.start_time).format('DD MMMM YYYY')} •{' '}
                        {dayjs(c.end_time).format('DD MMMM YYYY')}
                      </div>

                      <button className="mt-4 w-full py-2 text-sm rounded-lg bg-blue-50 dark:bg-blue-200 text-blue-600 dark:text-blue-800 font-medium hover:bg-blue-100 dark:hover:bg-blue-300 transition-colors">
                        Open Class
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full text-center py-10 text-slate-400 dark:text-slate-500">
                    No classes found in this category.
                  </div>
                )}
              </div>

              {/* BACK BUTTON */}
              <div className="flex justify-center pt-8">
                <button
                  onClick={() => navigate('/')}
                  className="flex items-center gap-2 px-4 py-2 text-sm bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-lg border border-slate-300 dark:border-slate-600"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Dashboard
                </button>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
