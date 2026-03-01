import { Router } from 'express';
import {
    addToMyList,
    removeFromMyList,
    getMyList,
    addToWatchHistory,
    getWatchHistory,
    getRecommendations,
} from '../controllers/user.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.get('/my-list', authenticate, getMyList);
router.post('/my-list', authenticate, addToMyList);
router.delete('/my-list/:movieId', authenticate, removeFromMyList);

router.get('/watch-history', authenticate, getWatchHistory);
router.post('/watch-history', authenticate, addToWatchHistory);

router.get('/recommendations', authenticate, getRecommendations);

export default router;
