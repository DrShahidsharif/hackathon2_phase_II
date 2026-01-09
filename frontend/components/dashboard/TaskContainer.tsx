import { taskApi } from '@/lib/api/api-client'
import TaskList from './TaskList'

interface Task {
  id: string
  title: string
  description?: string
  is_completed: boolean
  user_id: string
  created_at: string
  updated_at: string
}

export default async function TaskContainer({ userId }: { userId: string }) {
  try {
    const tasks = await taskApi.getTasks(userId)
    return <TaskList tasks={tasks} userId={userId} />
  } catch (error) {
    console.error('Error fetching tasks:', error)
    return <div>Error loading tasks</div>
  }
}