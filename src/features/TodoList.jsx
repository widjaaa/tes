import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';

export default function TodoList({ items = [], onAdd, onToggle, onDelete }) {
  const [newTodo, setNewTodo] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    onAdd(newTodo);
    setNewTodo('');
  };

  return (
    <div className="flex flex-col h-full">
      <div className="font-semibold text-lg mb-3">To-Do List</div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="gap-2 mb-4">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Tambah tugas baru..."
          className="w-full dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 mb-2"
        />
        <button
          type="submit"
          className="bg-blue-500 dark:bg-blue-600 text-white text-sm px-3 py-2 rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 transition"
        >
          Tambah
        </button>
      </form>

      {/* Scrollable list */}
      <div className="overflow-y-auto pr-1 flex-1">
        <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
          {items.length === 0 && (
            <li className="text-slate-400 dark:text-slate-500 italic">Tidak ada tugas</li>
          )}

          {items.map((it) => (
            <li
              key={it.id}
              className="flex items-center justify-between gap-3 p-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={it.completed}
                  onChange={() => onToggle(it.id, !it.completed)}
                />

                <span
                  className={it.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''}
                >
                  {it.title}
                </span>
              </div>

              <button
                onClick={() => onDelete(it.id)}
                className="text-slate-400 dark:text-slate-500 hover:text-red-500 dark:hover:text-red-600 transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
