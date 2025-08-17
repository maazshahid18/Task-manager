import React, { useState } from 'react';
import { type Task, TaskStatus } from '../types';
import { useTaskStore } from '../store/taskStore';
import { Edit, Trash2, Circle, Loader2, CheckCircle2 } from 'lucide-react';

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onEdit }) => {
    const { deleteTask } = useTaskStore();
    const [isConfirmingDelete, setConfirmingDelete] = useState(false);
    const [isExpanded, setExpanded] = useState(false);

    const handleDeleteClick = () => {
        deleteTask(task.id);
    };

    const statusConfig: Record<TaskStatus, { icon: React.ElementType; color: string; animate: boolean }> = {
        [TaskStatus.ToDo]: { icon: Circle, color: 'text-gray-500', animate: false },
        [TaskStatus.InProgress]: { icon: Loader2, color: 'text-yellow-500', animate: true },
        [TaskStatus.Done]: { icon: CheckCircle2, color: 'text-green-500', animate: false },
    };
    const CurrentIcon = statusConfig[task.status].icon;

    return (
        <div 
            className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
            onClick={() => setExpanded(!isExpanded)}
        >
            <div className="flex items-start gap-4">
                <div className={`mt-1 ${statusConfig[task.status].color}`}>
                    <CurrentIcon className={`h-6 w-6 ${statusConfig[task.status].animate ? 'animate-spin' : ''}`} />
                </div>
                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{task.title}</h3>
                </div>
                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    {isConfirmingDelete ? (
                        <>
                            <button onClick={handleDeleteClick} className="px-3 py-1 text-sm font-semibold text-white bg-red-600 rounded-md hover:bg-red-700">Confirm</button>
                            <button onClick={() => setConfirmingDelete(false)} className="px-3 py-1 text-sm font-semibold text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">Cancel</button>
                        </>
                    ) : (
                        <>
                            <button onClick={() => onEdit(task)} className="p-2 text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                                <Edit className="h-5 w-5" />
                            </button>
                            <button onClick={() => setConfirmingDelete(true)} className="p-2 text-gray-500 hover:text-red-600 dark:hover:text-red-400 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                                <Trash2 className="h-5 w-5" />
                            </button>
                        </>
                    )}
                </div>
            </div>
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-40 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                <p className="text-gray-600 dark:text-gray-400 pl-10">{task.description || "No description provided."}</p>
            </div>
        </div>
    );
};