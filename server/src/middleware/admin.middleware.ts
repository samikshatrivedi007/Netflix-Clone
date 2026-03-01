import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.middleware';

export const requireAdmin = (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
        res.status(401).json({ success: false, message: 'Not authenticated.' });
        return;
    }

    if (req.user.role !== 'admin') {
        res.status(403).json({ success: false, message: 'Access denied. Admins only.' });
        return;
    }

    next();
};
