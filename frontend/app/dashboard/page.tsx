'use client';

import { useEffect, useState } from 'react';
import { authApi } from '@/lib/api/api-client';
import TaskContainer from '@/components/dashboard/TaskContainer';

export default function DashboardPage() {
  const [userId, setUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUserId = async () => {
      try {
        const token = localStorage.getItem('access_token');
        if (!token) {
          setIsLoading(false);
          return;
        }

        // Validate token and get user info
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000'}/auth/validate-token`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          if (data.user_id) {
            console.log('Dashboard - Extracted user ID from token:', data.user_id, 'Type:', typeof data.user_id);
            setUserId(data.user_id);
          }
        }
      } catch (error) {
        console.error('Error validating token:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserId();
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <p className="text-lg mb-4">Please sign in to view your dashboard</p>
        <button
          onClick={() => window.location.href = '/login'}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200"
        >
          Sign In
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Tasks</h1>
      <TaskContainer userId={userId} />
    </div>
  )
}