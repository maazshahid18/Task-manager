Task Management Application
This is a feature-complete frontend application built with React and TypeScript, fulfilling the requirements of the provided case study. It simulates a full-stack experience with a client-side mock API, user authentication, and complete CRUD (Create, Read, Update, Delete) functionality for tasks.

The project has been refactored into a clean, modular architecture for readability and maintenance. It also includes several bonus features, such as a sign-up flow, a dark mode toggle, and full containerization with Docker.

Features Implemented
Authentication:

Secure sign-up for new users.

Login for existing users.

Session persistence across page reloads using localStorage.

Task Management:

Create: Add new tasks through a pop-up modal.

Read: View a list of all tasks on a central dashboard.

Update: Edit a task's title, description, and status in a modal.

Delete: Remove tasks with a confirmation step to prevent accidental deletion.

User Experience:

Dark Mode: A toggle to switch between light and dark themes, with the user's preference saved.

Responsive Design: The UI is fully responsive and mobile-friendly.

Interactive UI: Includes loading states, error messages, and animations for a smooth experience.

Expandable Tasks: Click on a task to view its full description.

Tech Stack
Framework: React (built with Vite)

Language: TypeScript

Styling: Tailwind CSS

State Management: Zustand (for simple, powerful global state)

Mock API: Mock Service Worker (MSW)

Containerization: Docker & Nginx

Icons: lucide-react

Project Structure
The application is organized into a modular structure for better separation of concerns:

src/
├── components/       # React components (AuthPage, DashboardPage, TaskItem, etc.)
│   └── modals/       # Modal components for creating and editing tasks
├── mocks/            # MSW configuration (browser.ts, handlers.ts)
├── store/            # Zustand stores (authStore, taskStore, uiStore)
├── types/            # Shared TypeScript type definitions (index.ts)
├── App.tsx           # Main component, handles routing logic
└── main.tsx          # Application entry point, initializes MSW

How to Run the Project
You can run this project either locally using Node.js or within a Docker container.

Running Locally
Clone the repository:

git clone <your-repository-url>
cd <project-folder>

Install dependencies:

npm install

Start the development server:

npm run dev

The application will be available at http://localhost:5173.

Running with Docker
Build the Docker image:
Make sure you have Docker Desktop running, then run:

docker build -t task-manager-app .

Run the Docker container:

docker run -p 8080:80 task-manager-app

Access the application:
Open your browser and navigate to http://localhost:8080.

How the Mock API Works
This project uses Mock Service Worker (MSW) to simulate a real backend. MSW intercepts network requests (fetch) made by the application and returns mocked data. This allows the application code to be written as if it's communicating with a real API, making it easy to switch to a live backend in the future.

Handlers: All mock API endpoints (/login, /signup, /tasks, etc.) are defined in src/mocks/handlers.ts.

Database: The "database" is a simple in-memory array of users and tasks within the handlers file.

Initialization: MSW is only active in the development environment, as configured in src/main.tsx.