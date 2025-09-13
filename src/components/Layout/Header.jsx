import { useAuth } from '../../hooks/useAuth';
import ThemeToggle from '../ThemeToggle';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white dark:bg-gray-800 shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-4">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">School Payments Dashboard</h1>
        <div className="flex items-center space-x-4">
          <ThemeToggle />
          <span className="text-gray-700 dark:text-gray-300">Welcome, {user?.email}</span>
          <button
            onClick={logout}
            className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:bg-indigo-700 dark:hover:bg-indigo-600"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;