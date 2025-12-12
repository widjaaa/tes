import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
    useEffect(() => {
        document.title = "Not Found";
      }, []);
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 dark:bg-slate-900 px-4">
      <h1 className="text-9xl font-bold text-gray-800 dark:text-gray-200">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-4">
        Page not found
      </h2>
      <p className="text-gray-500 dark:text-gray-400 mt-2 text-center max-w-md">
        The page you are looking for might have been removed, had its name
        changed, or is temporarily unavailable.
      </p>

      <div className="mt-8 flex gap-4">
        <Link
          to="/"
          className="px-6 py-2 bg-blue-600 dark:bg-blue-400 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-500 transition"
        >
          To Dashboard
        </Link>
      </div>
    </div>
  );
}
