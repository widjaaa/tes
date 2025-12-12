import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Calendar,
  FolderOpen,
  Settings,
  LogOut,
} from 'lucide-react';

export default function Sidebar({ isOpen, setIsOpen }) {
  const navigate = useNavigate();
  const location = useLocation();

  const menus = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Assignments', icon: FileText, path: '/Assignments' },
    { name: 'Classes', icon: FolderOpen, path: '/classes' },
    { name: 'Schedule', icon: Calendar, path: '/schedule' },
    { name: 'Edit Profile', icon: Settings, path: '/edit-profile' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    navigate('/login');
  };

  return (
    <>
      <aside
        className={`
          fixed top-0 left-0 h-full w-72 max-w-[80%] z-40 bg-transparent
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}

          lg:relative lg:translate-x-0 lg:h-auto lg:w-full lg:col-span-3
        `}
      >
        <div className="lg:sticky lg:top-6 space-y-6 h-full p-4 lg:p-0">
          <div className="h-full bg-gray-50 dark:bg-slate-950 dark:shadow-none lg:bg-transparent rounded-2xl shadow-xl lg:shadow-none p-4 lg:p-0">
            {/* BRAND */}
            <div className="bg-white dark:bg-slate-900/60 backdrop-blur-md border border-white/40 dark:border-slate-700 rounded-2xl p-4">
              <div className="text-2xl font-bold">AI Learning</div>
              <div className="text-sm text-slate-500 mt-1">
                Insight Dashboard
              </div>
            </div>

            {/* MENU */}
            <nav className="bg-white dark:bg-slate-900/60 backdrop-blur-md border border-white/40 dark:border-slate-700 rounded-2xl p-4 shadow-sm space-y-2 mt-6">
              {menus.map(({ name, icon: Icon, path }) => {
                const isActive = location.pathname === path;
                return (
                  <div
                    key={name}
                    onClick={() => {
                      navigate(path);
                      setIsOpen(false);
                    }}
                    className={`flex items-center gap-3 p-2 rounded-md cursor-pointer transition-all ${
                      isActive
                        ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 font-medium'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-400'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all ${
                        isActive ? 'bg-blue-100 dark:bg-blue-900/50' : 'bg-slate-100 dark:bg-slate-800'
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 ${
                          isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-600 dark:text-slate-400'
                        }`}
                      />
                    </div>
                    <div className="text-sm font-medium">{name}</div>
                  </div>
                );
              })}

              {/* LOGOUT */}
              <div
                onClick={handleLogout}
                className="flex items-center gap-3 p-2 rounded-md cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 mt-4"
              >
                <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-red-100 dark:bg-red-900/50">
                  <LogOut className="w-5 h-5" />
                </div>
                <div className="text-sm font-medium">Logout</div>
              </div>
            </nav>
          </div>
        </div>
      </aside>

      {/* OVERLAY */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
