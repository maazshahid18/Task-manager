import React from 'react';
import type { Task } from '../types';
import { TaskItem } from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onEditTask: (task: Task) => void;
}

export const TaskList: React.FC<TaskListProps> = ({ tasks, onEditTask }) => {
    if (tasks.length === 0) {
        return (
            <div className="text-center py-16">
                <h2 className="text-2xl font-semibold">No tasks yet!</h2>
                <p className="mt-2 text-gray-600 dark:text-gray-400">Click "Create Task" to get started.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {tasks.map(task => <TaskItem key={task.id} task={task} onEdit={onEditTask} />)}
        </div>
    );
};
