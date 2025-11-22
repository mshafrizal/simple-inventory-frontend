import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import LoginPage from './pages/LoginPage.tsx'
import { ProtectedRoute } from './components/routes/ProtectedRoute.tsx'
import { PublicRoute } from './components/routes/PublicRoute.tsx'
import MainMenuPage from './pages/MainMenuPage.tsx'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <App />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <MainMenuPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/auth/login"
                    element={
                        <PublicRoute>
                            <LoginPage />
                        </PublicRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    </StrictMode>
)
