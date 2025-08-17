// src/components/DashboardPage.tsx

import React, { useState, useEffect } from 'react';
import { LayoutDashboard, LogOut, Plus, Loader2, TriangleAlert } from 'lucide-react';
import { useTaskStore } from '../store/taskStore';
import { useAuthStore } from '../store/authStore';
import { TaskList } from './TaskList';
import { CreateTaskModal } from './modals/CreateTaskModal';
import { EditTaskModal } from './modals/EditTaskModal';
import type { Task } from '../types';

export const DashboardPage: React.FC = () => {
  const { tasks, isLoading, error, fetchTasks } = useTaskStore();
  const { logout } = useAuthStore();
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return (
    <>
      <div className="flex flex-col items-center min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-5xl">
          <h1 className="text-5xl font-bold text-center mb-8 text-gray-800 dark:text-white">Task Manager</h1>
          <div className="p-6 sm:p-8 space-y-6 bg-white rounded-2xl shadow-2xl dark:bg-gray-800">
            <header className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b dark:border-gray-700">
              <div className="flex items-center gap-3">
                <LayoutDashboard className="h-8 w-8 text-blue-500" />
                <h2 className="text-3xl font-bold">Dashboard</h2>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setCreateModalOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all">
                    <Plus className="h-5 w-5" />
                    <span>Create Task</span>
                </button>
                <button
                  onClick={logout}
                  className="flex items-center gap-2 px-4 py-2 font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              </div>
            </header>
            <main>
                {isLoading && (
                    <div className="flex justify-center items-center py-16">
                        <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
                    </div>
                )}
                {error && (
                    <div className="flex items-center justify-center p-4 space-x-2 text-red-800 bg-red-100 rounded-lg dark:bg-red-900/30 dark:text-red-400">
                        <TriangleAlert className="h-6 w-6" />
                        <span className="font-medium">Error: {error}</span>
                    </div>
                )}
                {!isLoading && !error && <TaskList tasks={tasks} onEditTask={setEditingTask} />}
            </main>
          </div>
        </div>
      </div>
      {isCreateModalOpen && <CreateTaskModal onClose={() => setCreateModalOpen(false)} />}
      {editingTask && <EditTaskModal task={editingTask} onClose={() => setEditingTask(null)} />}
    </>
  );
};
