import { useState, useEffect, useCallback } from 'react'
import type { Movie } from '../types'
import { userService } from '../services/user.service'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export const useMyList = () => {
    const { isAuthenticated } = useAuth()
    const [myList, setMyList] = useState<Movie[]>([])
    const [isLoading, setIsLoading] = useState(false)

    const fetchMyList = useCallback(async () => {
        if (!isAuthenticated) return
        setIsLoading(true)
        try {
            const list = await userService.getMyList()
            setMyList(list)
        } catch {
            // silent
        } finally {
            setIsLoading(false)
        }
    }, [isAuthenticated])

    useEffect(() => {
        fetchMyList()
    }, [fetchMyList])

    const addToList = async (movieId: string, movieTitle: string) => {
        try {
            await userService.addToMyList(movieId)
            await fetchMyList()
            toast.success(`${movieTitle} added to My List`)
        } catch {
            toast.error('Already in your list')
        }
    }

    const removeFromList = async (movieId: string, movieTitle: string) => {
        try {
            await userService.removeFromMyList(movieId)
            setMyList((prev) => prev.filter((m) => m._id !== movieId))
            toast.success(`${movieTitle} removed from My List`)
        } catch {
            toast.error('Failed to remove from list')
        }
    }

    const isInList = (movieId: string) => myList.some((m) => m._id === movieId)

    return { myList, isLoading, addToList, removeFromList, isInList, refetch: fetchMyList }
}
