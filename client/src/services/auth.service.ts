import api, { setTokens, clearTokens } from './api'
import type { LoginCredentials, RegisterCredentials, AuthResponse, User } from '../types'

export const authService = {
    async register(data: RegisterCredentials): Promise<AuthResponse> {
        const response = await api.post<AuthResponse>('/auth/register', data)
        setTokens(response.data.accessToken, response.data.refreshToken)
        localStorage.setItem('user', JSON.stringify(response.data.user))
        return response.data
    },

    async login(data: LoginCredentials): Promise<AuthResponse> {
        const response = await api.post<AuthResponse>('/auth/login', data)
        setTokens(response.data.accessToken, response.data.refreshToken)
        localStorage.setItem('user', JSON.stringify(response.data.user))
        return response.data
    },

    async logout(): Promise<void> {
        try {
            await api.post('/auth/logout')
        } finally {
            clearTokens()
        }
    },

    async getMe(): Promise<User> {
        const response = await api.get<{ success: boolean; user: User }>('/auth/me')
        return response.data.user
    },
}
