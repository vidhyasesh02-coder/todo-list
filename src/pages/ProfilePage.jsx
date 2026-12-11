
import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

function ProfilePage() {
  const { email, token } = useAuth();

  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    active: 0,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchTodoStats() {
      try {
        setIsLoading(true);
        setError('');

        const response = await fetch('/api/tasks?limit=100', {
          headers: {
            'X-CSRF-TOKEN': token,
          },
          credentials: 'include',
        });

        if (!response.ok) {
          throw new Error('Failed to fetch todo statistics');
        }

        const data = await response.json();
        const todos = data.tasks || [];

        const completed = todos.filter(
          (todo) => todo.isCompleted
        ).length;

        setStats({
          total: todos.length,
          completed,
          active: todos.length - completed,
        });
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    if (token) {
      fetchTodoStats();
    }
  }, [token]);

  const completionPercentage =
    stats.total > 0
      ? Math.round((stats.completed / stats.total) * 100)
      : 0;

  return (
    <div>
      <h2>User Profile</h2>

      <h3>User Information</h3>
      <p>Email: {email}</p>

      <h3>Todo Statistics</h3>

      {isLoading && <p>Loading statistics...</p>}

      {error && <p>Error: {error}</p>}

      {!isLoading && !error && (
        <div>
          <p>Total Todos: {stats.total}</p>
          <p>Completed Todos: {stats.completed}</p>
          <p>Active Todos: {stats.active}</p>
          <p>Completion Percentage: {completionPercentage}%</p>
        </div>
      )}
    </div>
  );
}

export default ProfilePage;
