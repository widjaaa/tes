import React from 'react';
import ProfileCard from './ProfileCard';
import { useUser } from '../context/UserContext';
import { Menu, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/UseTheme';

export default function Header({ onToggleSidebar }) {
  const { user, loading } = useUser();
  const { isDark, toggleTheme } = useTheme();

  if (loading) {
    return (
      <header className="flex items-center justify-between mb-6 lg:mb-8 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md p-4 lg:p-5 rounded-2xl border border-white/40 dark:border-slate-700 shadow-sm sticky top-0 z-20 animate-pulse">
        <div className="space-y-2">
          <div className="h-5 w-32 bg-slate-300 dark:bg-slate-700 rounded"></div>
          <div className="h-3 w-48 bg-slate-200 dark:bg-slate-800 rounded hidden md:block"></div>
        </div>

        <div className="flex items-center gap-3">
          <div className="h-8 w-8 bg-slate-200 dark:bg-slate-700 rounded-xl"></div>
          <div className="h-10 w-10 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
          <div className="h-8 w-8 bg-slate-200 dark:bg-slate-700 rounded-xl lg:hidden"></div>
        </div>
      </header>
    );
  }

  const name = user?.fullname || user?.username || 'Learner';

  return (
    <header className="flex items-center justify-between mb-6 lg:mb-8 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md p-4 lg:p-5 rounded-2xl border border-white/40 dark:border-slate-700 shadow-sm sticky top-0 z-20">
      <div>
        <h1 className="text-xl lg:text-2xl font-bold text-slate-800 dark:text-white">
          Hello, {name} 👋
        </h1>
        <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 hidden md:block mt-1">
          Let's learn something new today — personalized insights below
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 
                  hover:bg-gray-200 dark:hover:bg-gray-700 
                    active:scale-95 transition-all duration-200"
          title="Toggle theme"
        >
          {isDark ? (
            <Moon className="w-5 h-5 text-white" />
          ) : (
            <Sun className="w-5 h-5 text-yellow-400" />
          )}
        </button>

        <ProfileCard
          name={name}
          level="Pro"
          avatar={
            user?.avatar ||
            'https://api.dicebear.com/7.x/avataaars/svg?seed=Default'
          }
        />

        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 rounded-xl bg-white dark:bg-slate-800 shadow 
                  hover:bg-gray-100 dark:hover:bg-slate-700 
                    active:scale-95 transition-all"
        >
          <Menu className="w-5 h-5 text-slate-700 dark:text-white" />
        </button>
      </div>
    </header>
  );
}
