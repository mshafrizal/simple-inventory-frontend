import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { apiClient } from '@/lib/api/client'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'

interface LoginResponse {
    token: string
    expires_at: string
    user: {
        email: string
        role: string
    }
}

export default function LoginPage() {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const navigate = useNavigate()
    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const formData = new FormData(e.currentTarget)
        try {
            setLoading(true)
            const body = {
                username: formData.get('username') as string,
                password: formData.get('password') as string,
            }
            const res = await apiClient.post<LoginResponse>('/auth/login', body)
            localStorage.setItem('token', res.token)
            localStorage.setItem('expires_at', res.expires_at)
            localStorage.setItem('email', res.user.email)
            localStorage.setItem('role', res.user.role)
            navigate('/')
        } catch (error) {
            setError(error instanceof Error ? error.message : 'An error occurred')
        } finally {
            setLoading(false)
        }
    }
    return (
        <main className="mx-auto max-w-2xl">
            <h1 className="mb-8">Login</h1>
            {error && <p className="text-red border-red border p-2">{error}</p>}
            <form onSubmit={onSubmit} className="flex flex-col gap-4">
                <Input placeholder="Username" name="username" />
                <Input placeholder="Password" name="password" type="password" />
                <Button disabled={loading} type="submit">
                    Login
                </Button>
            </form>
        </main>
    )
}
