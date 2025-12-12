import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Menu, Moon, Sun } from 'lucide-react';

import { assignmentsService } from '../services/assignmentsService';
import { useTheme } from '../context/UseTheme';

import AssignmentCard from '../components/Assignments/AssignmentCard';
import AssignmentFilter from '../components/Assignments/AssignmentFilter';
import Sidebar from '../components/Sidebar';

export default function AssignmentPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [assignments, setAssignments] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    async function load() {
      try {
        const res = await assignmentsService.getList();
        setAssignments(res.data);
      } catch (err) {
        console.error('Gagal load assignments:', err);
      }
      setLoading(false);
    }
    load();
    document.title = 'Assignments | AI Learning Insight';
  }, []);

  const filteredAssignments = assignments.filter((a) => {
    const matchStatus = filter === 'all' || a.status === filter;
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 font-sans overflow-y-scroll">
      <div className="max-w-full grid lg:max-w-[1200px] lg:mx-auto lg:grid lg:grid-cols-12 lg:gap-6">
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

        <main className="lg:col-span-9 space-y-4 lg:space-y-6">
          {/* HEADER */}
          {loading ? (
            <div className="h-16 bg-white/50 dark:bg-slate-800/40 rounded-2xl animate-pulse" />
          ) : (
            <div
              className="flex items-center justify-between mb-6 lg:mb-8 bg-white/50 dark:bg-slate-900/50 
              backdrop-blur-sm p-4 rounded-2xl border border-white/50 dark:border-slate-700 shadow-sm sticky top-0 z-20"
            >
              <h1 className="text-xl sm:text-2xl font-bold">Assignments</h1>

              <div className="flex justify-center items-center gap-4">
                <p className="text-sm text-slate-500">
                  Your task and submission progress
                </p>

                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 
                  hover:bg-gray-200 dark:hover:bg-gray-700 active:scale-95 transition-all"
                >
                  {isDark ? (
                    <Moon className="w-5 h-5 text-white" />
                  ) : (
                    <Sun className="w-5 h-5 text-yellow-400" />
                  )}
                </button>

                <button
                  onClick={() => setIsSidebarOpen(true)}
                  className="lg:hidden p-2 rounded-xl bg-white dark:bg-slate-800 
                  shadow hover:bg-gray-100 dark:hover:bg-slate-700 active:scale-95 transition-all"
                >
                  <Menu className="w-5 h-5 text-slate-700 dark:text-white" />
                </button>
              </div>
            </div>
          )}

          {/* FILTER + SEARCH */}
          {loading ? (
            <div className="flex justify-between gap-3 animate-pulse">
              <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-xl w-48"></div>
              <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded-xl w-64"></div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <AssignmentFilter filter={filter} setFilter={setFilter} />

              <input
                type="text"
                placeholder="Search assignment..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="px-3 py-2 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 
                border rounded-lg text-sm w-full sm:w-64"
              />
            </div>
          )}

          {/* CARDS */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="p-4 h-40 bg-slate-200 dark:bg-slate-800 rounded-xl animate-pulse"
                  >
                    <div className="h-5 w-32 bg-slate-300 dark:bg-slate-700 rounded mb-3" />
                    <div className="h-4 w-20 bg-slate-300 dark:bg-slate-700 rounded mb-2" />
                    <div className="h-3 w-16 bg-slate-300 dark:bg-slate-700 rounded" />
                  </div>
                ))
              : filteredAssignments.map((a) => (
                  <AssignmentCard key={a.id} assignment={a} />
                ))}
          </section>

          {/* BACK BUTTON */}
          <section className="flex justify-center pt-4">
            {loading ? (
              <div className="h-10 w-48 bg-slate-200 dark:bg-slate-800 rounded-xl animate-pulse" />
            ) : (
              <button
                onClick={() => navigate('/')}
                className="flex items-center gap-2 px-4 py-2 text-sm bg-slate-100 dark:bg-slate-700 
                hover:bg-slate-200 dark:hover:bg-slate-600 transition rounded-lg 
                border border-slate-300 dark:border-slate-600"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </button>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
