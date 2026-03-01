import mongoose, { Document, Schema } from 'mongoose';

export interface IMovie extends Document {
    title: string;
    description: string;
    thumbnail: string;
    bannerImage: string;
    videoUrl: string;
    trailerUrl?: string;
    category: string;
    genre: string[];
    duration: number; // in minutes
    releaseYear: number;
    rating: number; // 0-10
    cast?: string[];
    director?: string;
    viewCount: number;
    likes: number;
    isFeatured: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const movieSchema = new Schema<IMovie>(
    {
        title: { type: String, required: true, trim: true },
        description: { type: String, required: true },
        thumbnail: { type: String, required: true },
        bannerImage: { type: String, required: true },
        videoUrl: { type: String, required: true },
        trailerUrl: { type: String },
        category: {
            type: String,
            required: true,
            enum: ['trending', 'popular', 'top-rated', 'action', 'comedy', 'drama', 'horror', 'sci-fi', 'romance', 'thriller', 'animation', 'documentary'],
        },
        genre: [{ type: String }],
        duration: { type: Number, required: true },
        releaseYear: { type: Number, required: true },
        rating: { type: Number, min: 0, max: 10, default: 0 },
        cast: [{ type: String }],
        director: { type: String },
        viewCount: { type: Number, default: 0 },
        likes: { type: Number, default: 0 },
        isFeatured: { type: Boolean, default: false },
    },
    { timestamps: true }
);

movieSchema.index({ title: 'text', description: 'text' });
movieSchema.index({ category: 1 });
movieSchema.index({ genre: 1 });
movieSchema.index({ rating: -1 });

export const Movie = mongoose.model<IMovie>('Movie', movieSchema);
