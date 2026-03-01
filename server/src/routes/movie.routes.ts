import { Router } from 'express';
import {
    getMovies,
    getMovieById,
    getFeaturedMovie,
    getTrending,
    getPopular,
    getTopRated,
    getByCategory,
    createMovie,
    updateMovie,
    deleteMovie,
} from '../controllers/movie.controller';
import { authenticate } from '../middleware/auth.middleware';
import { requireAdmin } from '../middleware/admin.middleware';

const router = Router();

// Public / user routes
router.get('/', authenticate, getMovies);
router.get('/featured', authenticate, getFeaturedMovie);
router.get('/trending', authenticate, getTrending);
router.get('/popular', authenticate, getPopular);
router.get('/top-rated', authenticate, getTopRated);
router.get('/category/:category', authenticate, getByCategory);
router.get('/:id', authenticate, getMovieById);

// Admin routes
router.post('/', authenticate, requireAdmin, createMovie);
router.put('/:id', authenticate, requireAdmin, updateMovie);
router.delete('/:id', authenticate, requireAdmin, deleteMovie);

export default router;
