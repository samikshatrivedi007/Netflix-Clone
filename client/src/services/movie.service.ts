import api from './api'
import type { Movie, MoviesResponse } from '../types'

export const movieService = {
    async getAll(params?: { search?: string; genre?: string; page?: number }): Promise<MoviesResponse> {
        const response = await api.get<MoviesResponse>('/movies', { params })
        return response.data
    },

    async getById(id: string): Promise<Movie> {
        const response = await api.get<{ success: boolean; movie: Movie }>(`/movies/${id}`)
        return response.data.movie
    },

    async getFeatured(): Promise<Movie> {
        const response = await api.get<{ success: boolean; movie: Movie }>('/movies/featured')
        return response.data.movie
    },

    async getTrending(): Promise<Movie[]> {
        const response = await api.get<{ success: boolean; movies: Movie[] }>('/movies/trending')
        return response.data.movies
    },

    async getPopular(): Promise<Movie[]> {
        const response = await api.get<{ success: boolean; movies: Movie[] }>('/movies/popular')
        return response.data.movies
    },

    async getTopRated(): Promise<Movie[]> {
        const response = await api.get<{ success: boolean; movies: Movie[] }>('/movies/top-rated')
        return response.data.movies
    },

    async getByCategory(category: string): Promise<Movie[]> {
        const response = await api.get<{ success: boolean; movies: Movie[] }>(`/movies/category/${category}`)
        return response.data.movies
    },

    async getRecommendations(): Promise<Movie[]> {
        const response = await api.get<{ success: boolean; movies: Movie[] }>('/users/recommendations')
        return response.data.movies
    },

    async create(data: Partial<Movie>): Promise<Movie> {
        const response = await api.post<{ success: boolean; movie: Movie }>('/movies', data)
        return response.data.movie
    },

    async update(id: string, data: Partial<Movie>): Promise<Movie> {
        const response = await api.put<{ success: boolean; movie: Movie }>(`/movies/${id}`, data)
        return response.data.movie
    },

    async delete(id: string): Promise<void> {
        await api.delete(`/movies/${id}`)
    },
}
