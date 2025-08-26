'use client'

import { useAuth } from '@/context/AuthContext'
import Link from 'next/link'

export default function HomePage() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {user ? (
            <div className="space-y-6">
              <h1 className="text-4xl font-bold text-gray-900">
                Welcome back, {user.email}!
              </h1>
              <p className="text-xl text-gray-600">
                You are successfully authenticated.
              </p>
              <button
                onClick={() => import('@/lib/supabaseClient').then(({ supabase }) => supabase.auth.signOut())}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <h1 className="text-4xl font-bold text-gray-900">
                Welcome to Next.js Auth App
              </h1>
              <p className="text-xl text-gray-600">
                Get started by signing in or creating an account.
              </p>
              <div className="flex justify-center space-x-4">
                <Link
                  href="/auth/login"
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Sign In
                </Link>
                <Link
                  href="/auth/register"
                  className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Sign Up
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
