import TaskContainer from '@/components/dashboard/TaskContainer'

export default function DashboardPage() {
  // Get user ID from session or context
  // For now, using a placeholder
  const userId = 'user-placeholder-id'

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Tasks</h1>
      <TaskContainer userId={userId} />
    </div>
  )
}