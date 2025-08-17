// src/store/taskStore.ts

import { create } from 'zustand';
import type { Task } from '../types';

interface TaskState {
    tasks: Task[];
    isLoading: boolean;
    error: string | null;
    fetchTasks: () => Promise<void>;
    addTask: (newTaskData: Omit<Task, 'id' | 'status'>) => Promise<void>;
    deleteTask: (taskId: string) => Promise<void>;
    updateTask: (taskId: string, updatedData: Partial<Omit<Task, 'id'>>) => Promise<void>;
}

export const useTaskStore = create<TaskState>((set, get) => ({
    tasks: [],
    isLoading: false,
    error: null,
    fetchTasks: async () => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch('/tasks');
            if (!response.ok) throw new Error('Failed to fetch tasks');
            const tasks = await response.json();
            set({ tasks, isLoading: false });
        } catch (error: any) {
            set({ error: error.message, isLoading: false });
        }
    },
    addTask: async (newTaskData) => {
        try {
            const response = await fetch('/tasks', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newTaskData),
            });
            if (!response.ok) throw new Error('Failed to add task');
            const newTask = await response.json();
            set({ tasks: [...get().tasks, newTask] });
        } catch (error: any) {
            console.error(error.message);
        }
    },
    deleteTask: async (taskId: string) => {
        try {
            const response = await fetch(`/tasks/${taskId}`, { method: 'DELETE' });
            if (!response.ok) throw new Error('Failed to delete task');
            set({ tasks: get().tasks.filter(task => task.id !== taskId) });
        } catch (error: any) {
            console.error(error.message);
        }
    },
    updateTask: async (taskId, updatedData) => {
        try {
            const response = await fetch(`/tasks/${taskId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedData),
            });
            if (!response.ok) throw new Error('Failed to update task');
            const updatedTask = await response.json();
            set({
                tasks: get().tasks.map(task =>
                    task.id === taskId ? updatedTask : task
                ),
            });
        } catch (error: any) {
            console.error(error.message);
        }
    }
}));
