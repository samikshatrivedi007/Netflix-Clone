// Auth types
export interface User {
    _id: string;
    name: string;
    email: string;
    role: 'user' | 'admin';
    myList?: Movie[];
    watchHistory?: WatchHistoryEntry[];
}

export interface AuthState {
    user: User | null;
    accessToken: string | null;
    isLoading: boolean;
    isAuthenticated: boolean;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterCredentials {
    name: string;
    email: string;
    password: string;
}

export interface AuthResponse {
    success: boolean;
    message: string;
    accessToken: string;
    refreshToken: string;
    user: User;
}

// Movie types
export interface Movie {
    _id: string;
    title: string;
    description: string;
    thumbnail: string;
    bannerImage: string;
    videoUrl: string;
    trailerUrl?: string;
    category: string;
    genre: string[];
    duration: number;
    releaseYear: number;
    rating: number;
    cast?: string[];
    director?: string;
    viewCount: number;
    likes: number;
    isFeatured: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface MovieFormData {
    title: string;
    description: string;
    thumbnail: string;
    bannerImage: string;
    videoUrl: string;
    trailerUrl?: string;
    category: string;
    genre: string[];
    duration: number;
    releaseYear: number;
    rating: number;
    cast?: string[];
    director?: string;
    isFeatured?: boolean;
}

export interface MoviesResponse {
    success: boolean;
    movies: Movie[];
    total?: number;
    page?: number;
    pages?: number;
}

// Watch history
export interface WatchHistoryEntry {
    movie: Movie;
    watchedAt: string;
    progress: number;
}

// API response
export interface ApiResponse<T = unknown> {
    success: boolean;
    message?: string;
    data?: T;
}

// Categories
export type MovieCategory =
    | 'trending'
    | 'popular'
    | 'top-rated'
    | 'action'
    | 'comedy'
    | 'drama'
    | 'horror'
    | 'sci-fi'
    | 'romance'
    | 'thriller'
    | 'animation'
    | 'documentary';

export const MOVIE_CATEGORIES: { label: string; value: MovieCategory }[] = [
    { label: 'Trending', value: 'trending' },
    { label: 'Popular', value: 'popular' },
    { label: 'Top Rated', value: 'top-rated' },
    { label: 'Action', value: 'action' },
    { label: 'Comedy', value: 'comedy' },
    { label: 'Drama', value: 'drama' },
    { label: 'Horror', value: 'horror' },
    { label: 'Sci-Fi', value: 'sci-fi' },
    { label: 'Romance', value: 'romance' },
    { label: 'Thriller', value: 'thriller' },
    { label: 'Animation', value: 'animation' },
    { label: 'Documentary', value: 'documentary' },
];
