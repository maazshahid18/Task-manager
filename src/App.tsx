
import { useAuthStore } from './store/authStore.ts';
import { DashboardPage } from './components/DashboardPage.tsx';
import { AuthPage } from './components/AuthPage.tsx';

export default function App() {
  const { isAuthenticated, login } = useAuthStore();

  // This hook must be at the top level of the component
  if (isAuthenticated) {
    return <DashboardPage />;
  }

  return (
    <div className="bg-gray-100 dark:bg-gray-900">
      <AuthPage onLoginSuccess={login} />
    </div>
  );
}
