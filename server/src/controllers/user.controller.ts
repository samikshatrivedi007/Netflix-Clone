import { Response, NextFunction } from 'express';
import { User } from '../models/User.model';
import { Movie } from '../models/Movie.model';
import { createError } from '../middleware/error.middleware';
import { AuthRequest } from '../middleware/auth.middleware';

// Add to My List
export const addToMyList = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { movieId } = req.body;
        const user = await User.findById(req.user?.userId);
        if (!user) throw createError('User not found.', 404);

        const movie = await Movie.findById(movieId);
        if (!movie) throw createError('Movie not found.', 404);

        if (user.myList.some((id) => id.toString() === movieId)) {
            res.status(400).json({ success: false, message: 'Movie already in your list.' });
            return;
        }

        user.myList.push(movie._id as unknown as typeof user.myList[0]);
        await user.save({ validateBeforeSave: false });

        res.json({ success: true, message: 'Added to My List.', myList: user.myList });
    } catch (error) {
        next(error);
    }
};

// Remove from My List
export const removeFromMyList = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { movieId } = req.params;
        const user = await User.findById(req.user?.userId);
        if (!user) throw createError('User not found.', 404);

        user.myList = user.myList.filter((id) => id.toString() !== movieId) as typeof user.myList;
        await user.save({ validateBeforeSave: false });

        res.json({ success: true, message: 'Removed from My List.', myList: user.myList });
    } catch (error) {
        next(error);
    }
};

// Get My List
export const getMyList = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const user = await User.findById(req.user?.userId).populate('myList');
        if (!user) throw createError('User not found.', 404);
        res.json({ success: true, myList: user.myList });
    } catch (error) {
        next(error);
    }
};

// Add to watch history
export const addToWatchHistory = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { movieId, progress } = req.body;
        const user = await User.findById(req.user?.userId);
        if (!user) throw createError('User not found.', 404);

        const existingIndex = user.watchHistory.findIndex((h) => h.movie.toString() === movieId);
        if (existingIndex > -1) {
            user.watchHistory[existingIndex].progress = progress || 0;
            user.watchHistory[existingIndex].watchedAt = new Date();
        } else {
            user.watchHistory.unshift({ movie: movieId, watchedAt: new Date(), progress: progress || 0 });
            // Keep only last 50 entries
            if (user.watchHistory.length > 50) user.watchHistory = user.watchHistory.slice(0, 50);
        }

        await user.save({ validateBeforeSave: false });
        res.json({ success: true, message: 'Watch history updated.' });
    } catch (error) {
        next(error);
    }
};

// Get watch history
export const getWatchHistory = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const user = await User.findById(req.user?.userId).populate('watchHistory.movie');
        if (!user) throw createError('User not found.', 404);
        res.json({ success: true, watchHistory: user.watchHistory });
    } catch (error) {
        next(error);
    }
};

// Get recommendations based on watch history genres
export const getRecommendations = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const user = await User.findById(req.user?.userId).populate('watchHistory.movie');
        if (!user || user.watchHistory.length === 0) {
            // Fallback to top rated
            const movies = await Movie.find().sort({ rating: -1 }).limit(12);
            res.json({ success: true, movies });
            return;
        }

        // Build genre frequency map from watch history
        const genreCount: Record<string, number> = {};
        const watchedIds = new Set<string>();

        for (const entry of user.watchHistory) {
            if (entry.movie) {
                const m = entry.movie as unknown as { genre: string[]; _id: { toString: () => string } };
                watchedIds.add(m._id.toString());
                for (const g of m.genre || []) {
                    genreCount[g] = (genreCount[g] || 0) + 1;
                }
            }
        }

        const topGenres = Object.entries(genreCount)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([genre]) => genre);

        const recommendations = await Movie.find({
            genre: { $in: topGenres },
            _id: { $nin: Array.from(watchedIds) },
        })
            .sort({ rating: -1 })
            .limit(12);

        res.json({ success: true, movies: recommendations });
    } catch (error) {
        next(error);
    }
};
