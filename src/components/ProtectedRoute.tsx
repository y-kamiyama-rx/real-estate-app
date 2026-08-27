import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

interface ProtectedRouteProps {
  children: ReactNode
}

// 未ログインの場合はログイン画面にリダイレクトする
function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { session, isLoading } = useAuth()

  if (isLoading) {
    return <p className="loading-message">読み込み中...</p>
  }

  if (!session) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

export default ProtectedRoute
