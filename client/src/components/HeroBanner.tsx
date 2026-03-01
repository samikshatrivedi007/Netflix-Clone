import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Play, Info, Plus, Check } from 'lucide-react'
import type { Movie } from '../types'
import { useMyList } from '../hooks/useMyList'
import { MovieModal } from './MovieModal'

interface HeroBannerProps {
    movie: Movie | null
    isLoading?: boolean
}

export const HeroBanner = ({ movie, isLoading }: HeroBannerProps) => {
    const navigate = useNavigate()
    const { isInList, addToList, removeFromList } = useMyList()
    const [imageLoaded, setImageLoaded] = useState(false)
    const [showModal, setShowModal] = useState(false)

    useEffect(() => {
        if (movie?.bannerImage) {
            const img = new Image()
            img.onload = () => setImageLoaded(true)
            img.src = movie.bannerImage
        }
    }, [movie?.bannerImage])

    if (isLoading || !movie) {
        return (
            <div className="relative w-full h-[85vh] skeleton" style={{ background: '#2a2a2a' }}>
                <div className="absolute bottom-0 left-0 right-0 hero-gradient h-full" />
                <div className="absolute bottom-24 left-8 md:left-16 space-y-4">
                    <div className="skeleton h-12 w-80 rounded" />
                    <div className="skeleton h-4 w-96 rounded" />
                    <div className="skeleton h-4 w-72 rounded" />
                    <div className="flex gap-3 mt-6">
                        <div className="skeleton h-12 w-32 rounded" />
                        <div className="skeleton h-12 w-36 rounded" />
                    </div>
                </div>
            </div>
        )
    }

    const inList = isInList(movie._id)

    return (
        <div className="relative w-full h-[85vh] overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center transition-opacity duration-700"
                style={{
                    backgroundImage: `url(${movie.bannerImage})`,
                    opacity: imageLoaded ? 1 : 0,
                }}
            />
            {/* Fallback color while loading */}
            <div className="absolute inset-0" style={{ background: '#1a1a2e', zIndex: -1 }} />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 hero-gradient" />

            {/* Content */}
            <div className="absolute bottom-24 left-8 md:left-16 max-w-xl slide-in-left">
                {/* Netflix Originals Badge */}
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-bold tracking-[0.3em] uppercase" style={{ color: '#E50914' }}>N</span>
                    <span className="text-sm font-semibold tracking-[0.25em] uppercase" style={{ color: '#e0e0e0' }}>SERIES</span>
                </div>

                {/* Title */}
                <h1 className="text-5xl md:text-7xl font-black text-white mb-4 leading-none"
                    style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.8)' }}>
                    {movie.title}
                </h1>

                {/* Meta */}
                <div className="flex items-center gap-4 mb-4 text-sm">
                    <span className="font-bold" style={{ color: '#46d369' }}>
                        {Math.round(movie.rating * 10)}% Match
                    </span>
                    <span style={{ color: '#b3b3b3' }}>{movie.releaseYear}</span>
                    <span className="px-1.5 py-0.5 rounded text-xs font-semibold"
                        style={{ border: '1px solid rgba(255,255,255,0.4)', color: 'rgba(255,255,255,0.7)' }}>
                        HD
                    </span>
                    <span style={{ color: '#b3b3b3' }}>{movie.duration} min</span>
                </div>

                {/* Description */}
                <p className="text-white text-sm md:text-base leading-relaxed mb-6 max-w-md line-clamp-3"
                    style={{ color: 'rgba(255,255,255,0.85)', textShadow: '1px 1px 4px rgba(0,0,0,0.6)' }}>
                    {movie.description}
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap gap-3">
                    <button
                        className="btn-netflix text-base"
                        onClick={() => navigate(`/player/${movie._id}`)}
                    >
                        <Play size={20} fill="white" />
                        Play
                    </button>
                    <button
                        className="btn-secondary text-base"
                        onClick={() => setShowModal(true)}
                    >
                        <Info size={20} />
                        More Info
                    </button>
                    <button
                        className="flex items-center justify-center w-12 h-12 rounded-full border-2 text-white transition-all hover:scale-110"
                        style={{ borderColor: 'rgba(255,255,255,0.6)', background: 'rgba(0,0,0,0.4)' }}
                        onClick={() => inList ? removeFromList(movie._id, movie.title) : addToList(movie._id, movie.title)}
                        title={inList ? 'Remove from My List' : 'Add to My List'}
                    >
                        {inList ? <Check size={18} /> : <Plus size={18} />}
                    </button>
                </div>
            </div>

            {/* Bottom fade */}
            <div
                className="absolute bottom-0 left-0 right-0 h-32"
                style={{ background: 'linear-gradient(to top, #141414, transparent)' }}
            />

            {/* More Info Modal */}
            {showModal && <MovieModal movie={movie} onClose={() => setShowModal(false)} />}
        </div>
    )
}
