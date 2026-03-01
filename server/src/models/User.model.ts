import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: 'user' | 'admin';
    myList: mongoose.Types.ObjectId[];
    watchHistory: {
        movie: mongoose.Types.ObjectId;
        watchedAt: Date;
        progress: number; // seconds watched
    }[];
    refreshToken?: string;
    comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        password: { type: String, required: true, minlength: 6 },
        role: { type: String, enum: ['user', 'admin'], default: 'user' },
        myList: [{ type: Schema.Types.ObjectId, ref: 'Movie' }],
        watchHistory: [
            {
                movie: { type: Schema.Types.ObjectId, ref: 'Movie' },
                watchedAt: { type: Date, default: Date.now },
                progress: { type: Number, default: 0 },
            },
        ],
        refreshToken: { type: String, select: false },
    },
    { timestamps: true }
);

// Hash password before save
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// Compare password
userSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
    return bcrypt.compare(candidatePassword, this.password);
};

export const User = mongoose.model<IUser>('User', userSchema);
