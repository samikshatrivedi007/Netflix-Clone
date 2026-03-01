import { useState, useEffect, useCallback } from 'react'
import type { WatchHistoryEntry } from '../types'
import { userService } from '../services/user.service'
import { useAuth } from '../context/AuthContext'

export const useWatchHistory = () => {
    const { isAuthenticated } = useAuth()
    const [watchHistory, setWatchHistory] = useState<WatchHistoryEntry[]>([])
    const [isLoading, setIsLoading] = useState(false)

    const fetchHistory = useCallback(async () => {
        if (!isAuthenticated) return
        setIsLoading(true)
        try {
            const history = await userService.getWatchHistory()
            setWatchHistory(history)
        } catch {
            // silent
        } finally {
            setIsLoading(false)
        }
    }, [isAuthenticated])

    useEffect(() => {
        fetchHistory()
    }, [fetchHistory])

    const recordWatch = async (movieId: string, progress: number = 0) => {
        try {
            await userService.addToWatchHistory(movieId, progress)
        } catch {
            // silent fail
        }
    }

    return { watchHistory, isLoading, recordWatch, refetch: fetchHistory }
}
