import { http, HttpResponse } from 'msw'
import { type Task, TaskStatus } from '../types'


const initialTasks: Task[] = [
    { id: '1', title: 'Set up project repository', description: 'Initialize git and push the initial commit to GitHub.', status: TaskStatus.Done },
    { id: '2', title: 'Implement authentication flow', description: 'Create login page, dashboard, and state management for auth.', status: TaskStatus.Done },
];

const getTasksFromStorage = (): Task[] => {
    const storedTasks = localStorage.getItem('mockTasks');
    return storedTasks ? JSON.parse(storedTasks) : initialTasks;
};

const saveTasksToStorage = (tasks: Task[]) => {
    localStorage.setItem('mockTasks', JSON.stringify(tasks));
};

if (!localStorage.getItem('mockTasks')) {
    saveTasksToStorage(initialTasks);
}

let users = [{ username: 'test', password: 'test123' }];


export const handlers = [
  // --- Auth Handlers (unchanged) ---
  http.post('/signup', async ({ request }) => {
    const { username, password } = await request.json() as any;
    if (users.find(user => user.username === username)) {
      return new HttpResponse(JSON.stringify({ message: 'Username already exists.' }), { status: 409 });
    }
    users.push({ username, password });
    return HttpResponse.json({ success: true, message: 'User created successfully.' }, { status: 201 });
  }),

  http.post('/login', async ({ request }) => {
    const { username, password } = await request.json() as any;
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      return HttpResponse.json({ success: true, token: `fake-jwt-for-${username}` });
    } else {
      return new HttpResponse(JSON.stringify({ message: 'Invalid username or password.' }), { status: 401 });
    }
  }),

  // --- Task Handlers (Now using localStorage) ---

  // Handles a GET /tasks request
  http.get('/tasks', () => {
    const tasks = getTasksFromStorage();
    return HttpResponse.json(tasks);
  }),

  // Handles a POST /tasks request
  http.post('/tasks', async ({ request }) => {
    const tasks = getTasksFromStorage();
    const { title, description } = await request.json() as any;
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      description,
      status: TaskStatus.ToDo,
    };
    tasks.push(newTask);
    saveTasksToStorage(tasks);
    return HttpResponse.json(newTask, { status: 201 });
  }),

  // Handles a PUT /tasks/:id request
  http.put('/tasks/:id', async ({ request, params }) => {
    let tasks = getTasksFromStorage();
    const { id } = params;
    const updatedData = await request.json() as Partial<Task>;
    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex !== -1) {
      tasks[taskIndex] = { ...tasks[taskIndex], ...updatedData };
      saveTasksToStorage(tasks);
      return HttpResponse.json(tasks[taskIndex]);
    }
    return new HttpResponse(null, { status: 404 });
  }),

  // Handles a DELETE /tasks/:id request
  http.delete('/tasks/:id', ({ params }) => {
    let tasks = getTasksFromStorage();
    const { id } = params;
    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex !== -1) {
      tasks.splice(taskIndex, 1);
      saveTasksToStorage(tasks);
      return new HttpResponse(null, { status: 204 });
    }
    return new HttpResponse(null, { status: 404 });
  }),
]
