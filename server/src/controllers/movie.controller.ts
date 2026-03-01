import { Response, NextFunction } from 'express';
import { Movie } from '../models/Movie.model';
import { createError } from '../middleware/error.middleware';
import { AuthRequest } from '../middleware/auth.middleware';

// Get all movies with optional filter/search
export const getMovies = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { search, genre, page = 1, limit = 20 } = req.query;
        const query: Record<string, unknown> = {};

        if (search) {
            query.$text = { $search: search as string };
        }
        if (genre) {
            query.genre = { $in: [genre] };
        }

        const skip = (Number(page) - 1) * Number(limit);
        const movies = await Movie.find(query).sort({ rating: -1 }).skip(skip).limit(Number(limit));
        const total = await Movie.countDocuments(query);

        res.json({ success: true, movies, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
    } catch (error) {
        next(error);
    }
};

// Get single movie
export const getMovieById = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) throw createError('Movie not found.', 404);

        // Increment view count
        movie.viewCount += 1;
        await movie.save({ validateBeforeSave: false });

        res.json({ success: true, movie });
    } catch (error) {
        next(error);
    }
};

// Get featured movie (for hero banner)
export const getFeaturedMovie = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const movie = await Movie.findOne({ isFeatured: true }).sort({ rating: -1 });
        if (!movie) {
            const fallback = await Movie.findOne().sort({ rating: -1 });
            res.json({ success: true, movie: fallback });
            return;
        }
        res.json({ success: true, movie });
    } catch (error) {
        next(error);
    }
};

// Get trending movies
export const getTrending = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const movies = await Movie.find({ category: 'trending' }).sort({ viewCount: -1 }).limit(20);
        res.json({ success: true, movies });
    } catch (error) {
        next(error);
    }
};

// Get popular movies
export const getPopular = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const movies = await Movie.find({ category: 'popular' }).sort({ rating: -1 }).limit(20);
        res.json({ success: true, movies });
    } catch (error) {
        next(error);
    }
};

// Get top rated
export const getTopRated = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const movies = await Movie.find({ category: 'top-rated' }).sort({ rating: -1 }).limit(20);
        res.json({ success: true, movies });
    } catch (error) {
        next(error);
    }
};

// Get by category
export const getByCategory = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const movies = await Movie.find({ category: req.params.category }).sort({ rating: -1 }).limit(20);
        res.json({ success: true, movies });
    } catch (error) {
        next(error);
    }
};

// Create movie (admin)
export const createMovie = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const movie = await Movie.create(req.body);
        res.status(201).json({ success: true, message: 'Movie created.', movie });
    } catch (error) {
        next(error);
    }
};

// Update movie (admin)
export const updateMovie = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!movie) throw createError('Movie not found.', 404);
        res.json({ success: true, message: 'Movie updated.', movie });
    } catch (error) {
        next(error);
    }
};

// Delete movie (admin)
export const deleteMovie = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const movie = await Movie.findByIdAndDelete(req.params.id);
        if (!movie) throw createError('Movie not found.', 404);
        res.json({ success: true, message: 'Movie deleted.' });
    } catch (error) {
        next(error);
    }
};
