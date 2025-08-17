// src/types/index.ts

export const TaskStatus = {
  ToDo: 'To Do',
  InProgress: 'In Progress',
  Done: 'Done',
} as const;

export type TaskStatus = typeof TaskStatus[keyof typeof TaskStatus];

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
}
