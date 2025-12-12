/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import BarProgress from '../components/Charts/BarProgress';
import PiePerformance from '../components/Charts/PiePerformance';
import RecentClasses from '../features/RecentClasses';
import TodoList from '../features/TodoList';
import StudySchedule from '../features/StudySchedule';
import DailyCheckIn from '../components/DailyCheckIn';
import DashboardAIInsights from '../components/AIInsight/DashboardAIInsights';
import Skeleton from '../components/Skeleton/Skeleton';
import dayjs from 'dayjs';

import { activitiesService } from '../services/activitiesService';
import { coursesService } from '../services/coursesService';
import { assignmentsService } from '../services/assignmentsService';
import { progressService } from '../services/progressService';
import { classesService } from '../services/classesService';
import { todosService } from '../services/todosService';
import { studyScheduleService } from '../services/studyScheduleService';
import { checkinService } from '../services/checkinService';

export default function DashboardInsight() {
  const [studyMinutes, setStudyMinutes] = useState(null);
  const [totalCourses, setTotalCourses] = useState(null);
  const [completedAssignments, setCompletedAssignments] = useState(null);
  const [weeklyProgress, setWeeklyProgress] = useState([]);
  const [performancePie, setPerformancePie] = useState([]);
  const [grade, setGrade] = useState(null);
  const [recentClassesData, setRecentClassesData] = useState([]);
  const [todos, setTodos] = useState([]);
  const [scheduleDays, setScheduleDays] = useState([]);
  const [checkinData, setCheckinData] = useState([]);
  const [todayChecked, setTodayChecked] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      loadStudyMinutes(),
      loadTotalCourses(),
      loadCompletedAssignments(),
      loadWeeklyProgress(),
      loadPerformance(),
      loadRecentClasses(),
      loadTodos(),
      loadStudySchedule(),
      loadCheckinMonth(),
    ]).finally(() => {
      setLoading(false);
    });

    document.title = 'Dashboard | AI Learning Insight';
  }, []);

  // STUDY
  async function loadStudyMinutes() {
    try {
      const res = await activitiesService.getSummary();
      setStudyMinutes(res.data.totalStudyMinutes);
    } catch (err) {
      console.error('Failed load study minutes:', err);
    }
  }

  // COURESES
  async function loadTotalCourses() {
    try {
      const res = await coursesService.getSummary();
      setTotalCourses(res.data.total); // FIX
    } catch (err) {
      console.error('Failed load total courses:', err);
    }
  }

  // ASSIGNMENTS
  async function loadCompletedAssignments() {
    try {
      const res = await assignmentsService.getSummary();
      setCompletedAssignments(res.data.completedAssignments);
    } catch (err) {
      console.error('Failed load assignments summary:', err);
    }
  }

  // WEEKLY PROGRESS
  async function loadWeeklyProgress() {
    try {
      const res = await progressService.getWeekly();
      const raw = res.data.days || [];

      const mapped = raw.map((item) => ({
        week: dayjs(item.date).format('ddd'), // Mon, Tue, Wed
        study: Number(item.duration),
        onlineTest: 0,
      }));

      setWeeklyProgress(mapped);
    } catch (err) {
      console.error('Failed load weekly progress:', err);
      setWeeklyProgress([]);
    }
  }

  // PERFORMANCE
  async function loadPerformance() {
    try {
      const res = await assignmentsService.getPerformance();
      const perf = Array.isArray(res.data.performance)
        ? res.data.performance
        : [];

      const grd = res.data.grade ?? null;

      setPerformancePie(perf);
      setGrade(grd);
    } catch (err) {
      console.error('Failed load performance:', err);
      setPerformancePie([]);
      setGrade(null);
    }
  }

  // CLASSES
  async function loadRecentClasses() {
    try {
      const res = await classesService.getRecent();
      setRecentClassesData(res.data.classes);
    } catch (err) {
      console.error('Failed load recent classes:', err);
    }
  }

  // TODOS
  async function loadTodos() {
    try {
      const res = await todosService.getAll();
      setTodos(res.data.todos);
    } catch (err) {
      console.error('Failed load todos:', err);
    }
  }

  async function handleAddTodo(title) {
    try {
      const res = await todosService.create(title);

      setTodos((prev) => [
        ...prev,
        {
          id: res.data.todoId,
          title,
          completed: false,
        },
      ]);
    } catch (err) {
      console.error('Failed add todo:', err);
    }
  }

  async function handleToggleTodo(id, newStatus) {
    try {
      const target = todos.find((t) => t.id === id);

      await todosService.toggle(id, newStatus, target.title);

      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id ? { ...todo, completed: newStatus } : todo
        )
      );
    } catch (err) {
      console.error('Failed toggle todo:', err);
    }
  }

  async function handleDeleteTodo(id) {
    try {
      await todosService.remove(id);

      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (err) {
      console.error('Failed delete todo:', err);
    }
  }

  // STUDY SCHEDULE
  async function loadStudySchedule() {
    try {
      const res = await studyScheduleService.getSchedule();
      const raw = Array.isArray(res.data.schedule) ? res.data.schedule : [];
      const normalized = raw.map((s) => {
        const dateStr = dayjs(s.schedule_date).format('DD MMM');
        const start = s.start_time ? s.start_time.slice(0, 5) : '';
        const end = s.end_time ? s.end_time.slice(0, 5) : '';
        const timeRange =
          start || end ? ` (${start}${end ? ' - ' + end : ''})` : '';
        return `${dateStr} — ${s.title}${timeRange}`;
      });

      setScheduleDays(normalized);
    } catch (err) {
      console.error('Failed load study schedule:', err);
      setScheduleDays([]);
    }
  }

  // CHECK IN
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;

  async function loadCheckinMonth() {
    try {
      const res = await checkinService.getMonth(year, month);
      const normalized = res.data.days.map((d) => d + '');

      setCheckinData(normalized);
      setTodayChecked(res.data.todayChecked);
    } catch (err) {
      console.error('Failed load check-in:', err);
    }
  }

  async function handleCheckToday() {
    try {
      await checkinService.checkToday();
      setTodayChecked(true);
      loadCheckinMonth(); // refresh kalender
    } catch (err) {
      console.error('Failed check-in today:', err);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 p-4 md:p-6 font-sans transition-colors">
      <div className="max-w-full md:max-w-[900px] lg:max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        {/* Sidebar */}
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

        {/* Main Content */}
        <main className="lg:col-span-9 space-y-4 md:space-y-5 lg:space-y-6">
          <Header onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

          {/* Stats */}
          <section className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 gap-2 md:gap-3 lg:gap-4">
            {loading ? (
              <>
                <Skeleton className="h-20" />
                <Skeleton className="h-20" />
                <Skeleton className="h-20" />
              </>
            ) : (
              <>
                <StatCard title="Courses" value={totalCourses}>
                  Active courses
                </StatCard>

                <StatCard title="Assessments" value={completedAssignments}>
                  Completed
                </StatCard>

                <StatCard title="Total Study Minutes" value={studyMinutes}>
                  Minutes
                </StatCard>
              </>
            )}
          </section>

          {/* Chart Section */}
          <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 md:gap-4">
            <div className="md:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-3 md:p-4 shadow-sm dark:shadow-none border border-white/40 dark:border-slate-700 transition-colors">
              <div className="flex items-center justify-between">
                <div className="font-semibold">Minutes Spent (weekly)</div>
              </div>

              <div className="mt-4">
                {loading ? (
                  <Skeleton className="h-40 w-full" />
                ) : weeklyProgress.length > 0 ? (
                  <BarProgress data={weeklyProgress} />
                ) : (
                  <div className="text-sm text-slate-400 dark:text-slate-600">
                    No data.
                  </div>
                )}
              </div>
            </div>

            <div
              className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm 
                dark:shadow-none border border-white/40 dark:border-slate-700 transition-colors 
                md:col-span-1"
            >
              <div className="font-semibold">Performance</div>

              <div className="mt-3">
                <div className="text-sm text-slate-400 dark:text-slate-600 mb-2">
                  Assignment Submission Performance
                </div>

                <div className="mt-6 flex items-center gap-4">
                  {loading ? (
                    <>
                      <Skeleton className="w-24 h-24 rounded-full" />
                      <Skeleton className="w-20 h-8 rounded-lg" />
                    </>
                  ) : (
                    <>
                      <div className="w-24 h-24 md:w-28 md:h-28">
                        <PiePerformance data={performancePie} />
                      </div>

                      <div>
                        <div className="text-3xl font-bold">{grade}</div>
                        <div className="text-sm text-slate-400 dark:text-slate-600">
                          Your Grade
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* AI Insight */}
          <section className="mt-5 md:mt-6">
            <DashboardAIInsights />
          </section>

          {/* Classes & Todo */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-slate-900 md:col-span-1 lg:col-span-2 rounded-2xl p-4 shadow-sm dark:shadow-none border border-white/40 dark:border-slate-700 h-80 flex flex-col overflow-hidden transition-colors">
              {loading ? (
                <Skeleton className="h-full w-full" />
              ) : (
                <RecentClasses classes={recentClassesData} />
              )}
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm dark:shadow-none border border-white/40 dark:border-slate-700 h-80 flex flex-col overflow-hidden">
              {loading ? (
                <Skeleton className="h-full w-full" />
              ) : (
                <TodoList
                  items={todos}
                  onAdd={handleAddTodo}
                  onToggle={handleToggleTodo}
                  onDelete={handleDeleteTodo}
                />
              )}
            </div>
          </section>

          {/* Schedule & Check In */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm dark:shadow-none border border-white/40 dark:border-slate-700 transition-colors">
              {loading ? (
                <Skeleton className="h-40 w-full" />
              ) : (
                <StudySchedule
                  days={Array.isArray(scheduleDays) ? scheduleDays : []}
                />
              )}
            </div>

            <div className="bg-white dark:bg-slate-900 md:col-span-1 lg:col-span-2 rounded-2xl p-4 shadow-sm dark:shadow-none border border-white/40 dark:border-slate-700 transition-colors">
              {loading ? (
                <Skeleton className="h-56 w-full" />
              ) : (
                <DailyCheckIn
                  days={Array.isArray(checkinData) ? checkinData : []}
                  todayChecked={todayChecked}
                  onCheckToday={handleCheckToday}
                />
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
