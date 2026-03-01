import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { X, Play, Plus, Check, Star, Clock, Calendar } from 'lucide-react'
import type { Movie } from '../types'
import { useMyList } from '../hooks/useMyList'

interface MovieModalProps {
    movie: Movie
    onClose: () => void
}

export const MovieModal = ({ movie, onClose }: MovieModalProps) => {
    const navigate = useNavigate()
    const { isInList, addToList, removeFromList } = useMyList()
    const inList = isInList(movie._id)

    // Close on Escape
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
        document.addEventListener('keydown', handleKey)
        document.body.style.overflow = 'hidden'
        return () => {
            document.removeEventListener('keydown', handleKey)
            document.body.style.overflow = ''
        }
    }, [onClose])

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 fade-in"
            style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)' }}
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-2xl rounded-xl overflow-hidden shadow-2xl"
                style={{ background: '#181818', maxHeight: '90vh', overflowY: 'auto' }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Banner */}
                <div className="relative h-80 overflow-hidden">
                    <img
                        src={movie.bannerImage}
                        alt={movie.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #181818 0%, rgba(24,24,24,0.5) 50%, transparent 100%)' }} />

                    {/* Close button */}
                    <button
                        className="absolute top-4 right-4 flex items-center justify-center w-9 h-9 rounded-full text-white hover:scale-110 transition-transform"
                        style={{ background: 'rgba(20,20,20,0.8)' }}
                        onClick={onClose}
                    >
                        <X size={18} />
                    </button>

                    {/* Title + play */}
                    <div className="absolute bottom-6 left-6">
                        <h2 className="text-white font-black text-3xl mb-4" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.8)' }}>
                            {movie.title}
                        </h2>
                        <div className="flex gap-2">
                            <button
                                className="btn-netflix text-sm py-2 px-5"
                                onClick={() => { onClose(); navigate(`/player/${movie._id}`) }}
                            >
                                <Play size={16} fill="white" />
                                Play
                            </button>
                            <button
                                className="flex items-center justify-center w-10 h-10 rounded-full border-2 text-white transition-all hover:scale-110"
                                style={{ borderColor: 'rgba(255,255,255,0.5)', background: 'rgba(42,42,42,0.7)' }}
                                onClick={() => inList ? removeFromList(movie._id, movie.title) : addToList(movie._id, movie.title)}
                            >
                                {inList ? <Check size={16} /> : <Plus size={16} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Details */}
                <div className="p-6">
                    <div className="flex items-center gap-4 mb-4 flex-wrap">
                        <span className="font-bold text-sm" style={{ color: '#46d369' }}>
                            {Math.round(movie.rating * 10)}% Match
                        </span>
                        <div className="flex items-center gap-1 text-sm" style={{ color: '#b3b3b3' }}>
                            <Calendar size={13} />
                            {movie.releaseYear}
                        </div>
                        <div className="flex items-center gap-1 text-sm" style={{ color: '#b3b3b3' }}>
                            <Clock size={13} />
                            {movie.duration} min
                        </div>
                        <div className="flex items-center gap-1 text-sm" style={{ color: '#b3b3b3' }}>
                            <Star size={13} style={{ color: '#f5c518', fill: '#f5c518' }} />
                            {movie.rating.toFixed(1)}/10
                        </div>
                        <span className="px-1.5 py-0.5 rounded text-xs" style={{ border: '1px solid rgba(255,255,255,0.4)', color: 'rgba(255,255,255,0.6)' }}>
                            HD
                        </span>
                    </div>

                    <p className="text-sm leading-relaxed mb-5" style={{ color: '#d2d2d2' }}>
                        {movie.description}
                    </p>

                    <div className="space-y-2 text-sm">
                        {movie.director && (
                            <p><span style={{ color: '#808080' }}>Director: </span>
                                <span className="text-white">{movie.director}</span></p>
                        )}
                        {movie.cast && movie.cast.length > 0 && (
                            <p><span style={{ color: '#808080' }}>Cast: </span>
                                <span className="text-white">{movie.cast.join(', ')}</span></p>
                        )}
                        {movie.genre.length > 0 && (
                            <p><span style={{ color: '#808080' }}>Genres: </span>
                                <span className="text-white">{movie.genre.join(', ')}</span></p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
