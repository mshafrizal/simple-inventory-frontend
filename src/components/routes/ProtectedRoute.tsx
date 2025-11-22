import { Navigate } from 'react-router'
import { type ReactNode } from 'react'

interface ProtectedRouteProps {
    children: ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
    const token = localStorage.getItem('token')
    const expiresAt = localStorage.getItem('expires_at')

    // Check if token exists and hasn't expired
    const isAuthenticated = token && expiresAt && new Date(expiresAt) > new Date()

    if (!isAuthenticated) {
        // Clear invalid/expired tokens
        localStorage.removeItem('token')
        localStorage.removeItem('expires_at')
        localStorage.removeItem('email')
        localStorage.removeItem('role')

        return <Navigate to="/auth/login" replace />
    }

    return <>{children}</>
}
