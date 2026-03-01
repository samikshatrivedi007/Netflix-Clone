import api from './api'
import type { Movie, WatchHistoryEntry } from '../types'

export const userService = {
    async getMyList(): Promise<Movie[]> {
        const response = await api.get<{ success: boolean; myList: Movie[] }>('/users/my-list')
        return response.data.myList
    },

    async addToMyList(movieId: string): Promise<void> {
        await api.post('/users/my-list', { movieId })
    },

    async removeFromMyList(movieId: string): Promise<void> {
        await api.delete(`/users/my-list/${movieId}`)
    },

    async getWatchHistory(): Promise<WatchHistoryEntry[]> {
        const response = await api.get<{ success: boolean; watchHistory: WatchHistoryEntry[] }>('/users/watch-history')
        return response.data.watchHistory
    },

    async addToWatchHistory(movieId: string, progress: number = 0): Promise<void> {
        await api.post('/users/watch-history', { movieId, progress })
    },
}
