import { Navigate } from 'react-router'
import { type ReactNode } from 'react'

interface PublicRouteProps {
    children: ReactNode
}

export function PublicRoute({ children }: PublicRouteProps) {
    const token = localStorage.getItem('token')
    const expiresAt = localStorage.getItem('expires_at')

    // Check if token exists and hasn't expired
    const isAuthenticated = token && expiresAt && new Date(expiresAt) > new Date()

    if (isAuthenticated) {
        // User is already logged in, redirect to home
        return <Navigate to="/" replace />
    }

    return <>{children}</>
}
