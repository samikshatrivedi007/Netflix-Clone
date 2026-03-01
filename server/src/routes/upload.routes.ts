import { Router } from 'express';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import { authenticate } from '../middleware/auth.middleware';
import { requireAdmin } from '../middleware/admin.middleware';
import { Request, Response, NextFunction } from 'express';

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = multer.memoryStorage();
const upload = multer({ storage, limits: { fileSize: 500 * 1024 * 1024 } }); // 500MB

const router = Router();

router.post(
    '/image',
    authenticate,
    requireAdmin,
    upload.single('image'),
    async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            if (!req.file) {
                res.status(400).json({ success: false, message: 'No file uploaded.' });
                return;
            }

            const b64 = Buffer.from(req.file.buffer).toString('base64');
            const dataUri = `data:${req.file.mimetype};base64,${b64}`;

            const result = await cloudinary.uploader.upload(dataUri, {
                folder: 'netflix-clone/images',
                resource_type: 'image',
            });

            res.json({ success: true, url: result.secure_url, publicId: result.public_id });
        } catch (error) {
            next(error);
        }
    }
);

router.post(
    '/video',
    authenticate,
    requireAdmin,
    upload.single('video'),
    async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            if (!req.file) {
                res.status(400).json({ success: false, message: 'No file uploaded.' });
                return;
            }

            const b64 = Buffer.from(req.file.buffer).toString('base64');
            const dataUri = `data:${req.file.mimetype};base64,${b64}`;

            const result = await cloudinary.uploader.upload(dataUri, {
                folder: 'netflix-clone/videos',
                resource_type: 'video',
                chunk_size: 6000000,
            });

            res.json({ success: true, url: result.secure_url, publicId: result.public_id });
        } catch (error) {
            next(error);
        }
    }
);

export default router;
