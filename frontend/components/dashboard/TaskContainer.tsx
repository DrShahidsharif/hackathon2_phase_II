'use client';

import { useState, useEffect } from 'react';
import { taskApi } from '@/lib/api/api-client';
import TaskList from './TaskList';

interface Task {
  id: string;
  title: string;
  description?: string;
  is_completed: boolean;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export default function TaskContainer({ userId }: { userId: string }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true; // Flag to prevent state updates after unmount

    const fetchTasks = async () => {
      try {
        if (isMounted) {
          setLoading(true);
        }
        const fetchedTasks = await taskApi.getTasks(userId);
        if (isMounted) {
          setTasks(Array.isArray(fetchedTasks) ? fetchedTasks : []);
        }
      } catch (err) {
        if (isMounted) {
          console.error('Error fetching tasks:', err);
          setError('Failed to load tasks');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    if (userId) {
      fetchTasks();
    }

    // Cleanup function to set isMounted to false
    return () => {
      isMounted = false;
    };
  }, [userId]);

  if (loading) {
    return <div>Loading tasks...</div>;
  }

  if (error) {
    return <div>Error loading tasks: {error}</div>;
  }

  return <TaskList tasks={tasks} userId={userId} />;
}