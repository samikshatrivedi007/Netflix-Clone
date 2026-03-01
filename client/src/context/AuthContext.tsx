import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import type { User, LoginCredentials, RegisterCredentials } from '../types'
import { authService } from '../services/auth.service'
import { getAccessToken } from '../services/api'

interface AuthContextType {
    user: User | null
    isLoading: boolean
    isAuthenticated: boolean
    login: (credentials: LoginCredentials) => Promise<void>
    register: (credentials: RegisterCredentials) => Promise<void>
    logout: () => Promise<void>
    updateUser: (user: User) => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    const initAuth = useCallback(async () => {
        try {
            const token = getAccessToken()
            if (!token) {
                setIsLoading(false)
                return
            }
            // Try to get cached user first for immediate render
            const cachedUser = localStorage.getItem('user')
            if (cachedUser) {
                setUser(JSON.parse(cachedUser))
            }
            // Then fetch fresh user
            const freshUser = await authService.getMe()
            setUser(freshUser)
            localStorage.setItem('user', JSON.stringify(freshUser))
        } catch {
            localStorage.removeItem('accessToken')
            localStorage.removeItem('refreshToken')
            localStorage.removeItem('user')
            setUser(null)
        } finally {
            setIsLoading(false)
        }
    }, [])

    useEffect(() => {
        initAuth()
    }, [initAuth])

    const login = async (credentials: LoginCredentials) => {
        const data = await authService.login(credentials)
        setUser(data.user)
    }

    const register = async (credentials: RegisterCredentials) => {
        const data = await authService.register(credentials)
        setUser(data.user)
    }

    const logout = async () => {
        await authService.logout()
        setUser(null)
    }

    const updateUser = (updatedUser: User) => {
        setUser(updatedUser)
        localStorage.setItem('user', JSON.stringify(updatedUser))
    }

    return (
        <AuthContext.Provider value={{ user, isLoading, isAuthenticated: !!user, login, register, logout, updateUser }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) throw new Error('useAuth must be used within AuthProvider')
    return context
}
