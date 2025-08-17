// src/mocks/handlers.ts

import { http, HttpResponse } from 'msw'
import { type Task, TaskStatus } from '../types'

// In-memory "database" for users and tasks
let users = [{ username: 'test', password: 'test123' }];
let mockTasks: Task[] = [
    { id: '1', title: 'Set up project repository', description: 'Initialize git and push the initial commit to GitHub.', status: TaskStatus.Done },
    { id: '2', title: 'Implement authentication flow', description: 'Create login page, dashboard, and state management for auth.', status: TaskStatus.Done },
];

export const handlers = [
  // Handles a POST /signup request
  http.post('/signup', async ({ request }) => {
    const { username, password } = await request.json() as any;

    if (users.find(user => user.username === username)) {
      return new HttpResponse(JSON.stringify({ message: 'Username already exists.' }), { status: 409 });
    }

    users.push({ username, password });
    return HttpResponse.json({ success: true, message: 'User created successfully.' }, { status: 201 });
  }),

  // Handles a POST /login request
  http.post('/login', async ({ request }) => {
    const { username, password } = await request.json() as any;
    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
      return HttpResponse.json({
        success: true,
        token: `fake-jwt-for-${username}`,
      });
    } else {
      return new HttpResponse(JSON.stringify({ message: 'Invalid username or password.' }), { status: 401 });
    }
  }),

  // Task handlers (unchanged)
  http.get('/tasks', () => HttpResponse.json(mockTasks)),
  http.post('/tasks', async ({ request }) => {
    const { title, description } = await request.json() as any;
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      description,
      status: TaskStatus.ToDo,
    };
    mockTasks.push(newTask);
    return HttpResponse.json(newTask, { status: 201 });
  }),
  http.put('/tasks/:id', async ({ request, params }) => {
    const { id } = params;
    const updatedData = await request.json() as Partial<Task>;
    const taskIndex = mockTasks.findIndex(task => task.id === id);
    if (taskIndex !== -1) {
      mockTasks[taskIndex] = { ...mockTasks[taskIndex], ...updatedData };
      return HttpResponse.json(mockTasks[taskIndex]);
    }
    return new HttpResponse(null, { status: 404 });
  }),
  http.delete('/tasks/:id', ({ params }) => {
    const { id } = params;
    const taskIndex = mockTasks.findIndex(task => task.id === id);
    if (taskIndex !== -1) {
      mockTasks.splice(taskIndex, 1);
      return new HttpResponse(null, { status: 204 });
    }
    return new HttpResponse(null, { status: 404 });
  }),
]
