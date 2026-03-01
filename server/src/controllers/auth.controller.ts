import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User.model';
import {
    generateAccessToken,
    generateRefreshToken,
    verifyRefreshToken,
} from '../utils/jwt.utils';
import { createError } from '../middleware/error.middleware';
import { AuthRequest } from '../middleware/auth.middleware';

// Register
export const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { name, email, password, role } = req.body;

        const existing = await User.findOne({ email });
        if (existing) {
            throw createError('Email already in use.', 400);
        }

        const user = await User.create({ name, email, password, role: role === 'admin' ? 'admin' : 'user' });

        const payload = { userId: user._id.toString(), email: user.email, role: user.role };
        const accessToken = generateAccessToken(payload);
        const refreshToken = generateRefreshToken(payload);

        user.refreshToken = refreshToken;
        await user.save({ validateBeforeSave: false });

        res.status(201).json({
            success: true,
            message: 'User registered successfully.',
            accessToken,
            refreshToken,
            user: { _id: user._id, name: user.name, email: user.email, role: user.role },
        });
    } catch (error) {
        next(error);
    }
};

// Login
export const login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email }).select('+refreshToken');
        if (!user) {
            throw createError('Invalid credentials.', 401);
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            throw createError('Invalid credentials.', 401);
        }

        const payload = { userId: user._id.toString(), email: user.email, role: user.role };
        const accessToken = generateAccessToken(payload);
        const refreshToken = generateRefreshToken(payload);

        user.refreshToken = refreshToken;
        await user.save({ validateBeforeSave: false });

        res.json({
            success: true,
            message: 'Logged in successfully.',
            accessToken,
            refreshToken,
            user: { _id: user._id, name: user.name, email: user.email, role: user.role },
        });
    } catch (error) {
        next(error);
    }
};

// Logout
export const logout = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const userId = req.user?.userId;
        if (userId) {
            await User.findByIdAndUpdate(userId, { refreshToken: null });
        }
        res.json({ success: true, message: 'Logged out successfully.' });
    } catch (error) {
        next(error);
    }
};

// Refresh Token
export const refreshToken = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { refreshToken: token } = req.body;
        if (!token) {
            throw createError('Refresh token required.', 401);
        }

        const decoded = verifyRefreshToken(token);
        const user = await User.findById(decoded.userId).select('+refreshToken');

        if (!user || user.refreshToken !== token) {
            throw createError('Invalid refresh token.', 401);
        }

        const payload = { userId: user._id.toString(), email: user.email, role: user.role };
        const newAccessToken = generateAccessToken(payload);
        const newRefreshToken = generateRefreshToken(payload);

        user.refreshToken = newRefreshToken;
        await user.save({ validateBeforeSave: false });

        res.json({
            success: true,
            accessToken: newAccessToken,
            refreshToken: newRefreshToken,
        });
    } catch (error) {
        next(error);
    }
};

// Get current user
export const getMe = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const user = await User.findById(req.user?.userId).populate('myList');
        if (!user) {
            throw createError('User not found.', 404);
        }
        res.json({ success: true, user });
    } catch (error) {
        next(error);
    }
};
