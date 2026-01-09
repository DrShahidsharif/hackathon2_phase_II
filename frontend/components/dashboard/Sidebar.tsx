'use client'

import { signOut } from 'better-auth/client'
import { useSession } from 'better-auth/react'

export default function Sidebar() {
  const { data: session, isLoading } = useSession()

  const handleSignOut = async () => {
    try {
      await signOut()
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  return (
    <aside className="hidden md:flex md:w-64 bg-white shadow-md flex-col">
      <div className="p-4 border-b">
        <h2 className="text-xl font-semibold text-gray-800">Task Dashboard</h2>
      </div>
      <div className="p-4 flex-1">
        <div className="bg-gray-100 rounded-lg p-4 mb-4">
          <h3 className="font-medium text-gray-700">User Profile</h3>
          {isLoading ? (
            <p className="text-sm text-gray-500 mt-1">Loading...</p>
          ) : session ? (
            <>
              <p className="text-sm text-gray-700 mt-1">{session.user?.email || session.user?.name || 'Logged in user'}</p>
              <p className="text-xs text-gray-500 mt-1">ID: {session.user?.id}</p>
            </>
          ) : (
            <p className="text-sm text-gray-500 mt-1">Not logged in</p>
          )}
        </div>
      </div>
      <div className="p-4 border-t">
        <button
          onClick={handleSignOut}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-md transition duration-200"
        >
          Sign Out
        </button>
      </div>
    </aside>
  )
}