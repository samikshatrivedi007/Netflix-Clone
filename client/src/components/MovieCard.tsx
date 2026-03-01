import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Play, Plus, Check, ThumbsUp, ChevronDown } from 'lucide-react'
import type { Movie } from '../types'
import { useMyList } from '../hooks/useMyList'
import toast from 'react-hot-toast'

interface MovieCardProps {
    movie: Movie
    onMoreInfo?: (movie: Movie) => void
}

export const MovieCard = ({ movie, onMoreInfo }: MovieCardProps) => {
    const navigate = useNavigate()
    const { isInList, addToList, removeFromList } = useMyList()
    const [imageError, setImageError] = useState(false)
    const [liked, setLiked] = useState(false)
    const inList = isInList(movie._id)

    const handleLike = (e: React.MouseEvent) => {
        e.stopPropagation()
        setLiked((prev) => {
            const next = !prev
            toast(next ? `👍 Liked "${movie.title}"` : `Removed like from "${movie.title}"`, {
                style: { background: '#1f1f1f', color: '#fff', border: '1px solid #3d3d3d' },
                duration: 2000,
            })
            return next
        })
    }

    return (
        <div
            className="movie-card relative flex-shrink-0 cursor-pointer rounded overflow-hidden group"
            style={{ width: '220px', height: '130px' }}
        >
            {/* Thumbnail */}
            {!imageError ? (
                <img
                    src={movie.thumbnail}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                    onError={() => setImageError(true)}
                    loading="lazy"
                />
            ) : (
                <div
                    className="w-full h-full flex items-center justify-center text-center p-2"
                    style={{ background: 'linear-gradient(135deg, #1f1f1f, #2d2d2d)' }}
                >
                    <span className="text-sm font-semibold text-white leading-tight">{movie.title}</span>
                </div>
            )}

            {/* Hover overlay */}
            <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0) 100%)' }}
            >
                {/* Rating bar */}
                <div
                    className="absolute top-0 left-0 h-1"
                    style={{
                        width: `${(movie.rating / 10) * 100}%`,
                        background: '#E50914',
                    }}
                />

                <div className="p-3">
                    <p className="text-white font-bold text-sm mb-2 leading-tight">{movie.title}</p>

                    {/* Action buttons */}
                    <div className="flex items-center gap-1.5 mb-2">
                        <button
                            className="w-7 h-7 rounded-full flex items-center justify-center transition-transform hover:scale-110"
                            style={{ background: 'white' }}
                            onClick={(e) => { e.stopPropagation(); navigate(`/player/${movie._id}`) }}
                            title="Play"
                        >
                            <Play size={12} fill="black" color="black" />
                        </button>

                        <button
                            className="w-7 h-7 rounded-full flex items-center justify-center border border-white/50 text-white transition-all hover:border-white hover:scale-110"
                            style={{ background: 'rgba(42,42,42,0.8)' }}
                            onClick={(e) => {
                                e.stopPropagation()
                                inList ? removeFromList(movie._id, movie.title) : addToList(movie._id, movie.title)
                            }}
                            title={inList ? 'Remove from My List' : 'Add to My List'}
                        >
                            {inList ? <Check size={12} /> : <Plus size={12} />}
                        </button>

                        <button
                            className="w-7 h-7 rounded-full flex items-center justify-center border transition-all hover:scale-110"
                            style={{
                                background: liked ? 'rgba(59,130,246,0.3)' : 'rgba(42,42,42,0.8)',
                                borderColor: liked ? '#3b82f6' : 'rgba(255,255,255,0.5)',
                                color: liked ? '#3b82f6' : 'white',
                            }}
                            onClick={handleLike}
                            title={liked ? 'Unlike' : 'Like'}
                        >
                            <ThumbsUp size={11} fill={liked ? '#3b82f6' : 'none'} />
                        </button>

                        <button
                            className="w-7 h-7 rounded-full flex items-center justify-center border border-white/50 text-white transition-all hover:border-white hover:scale-110 ml-auto"
                            style={{ background: 'rgba(42,42,42,0.8)' }}
                            onClick={(e) => { e.stopPropagation(); if (onMoreInfo) onMoreInfo(movie) }}
                            title="More Info"
                        >
                            <ChevronDown size={12} />
                        </button>
                    </div>

                    {/* Meta info */}
                    <div className="flex items-center gap-2 text-xs">
                        <span className="font-bold" style={{ color: '#46d369' }}>
                            {Math.round(movie.rating * 10)}% Match
                        </span>
                        <span style={{ color: '#b3b3b3' }}>{movie.releaseYear}</span>
                        <span className="px-1 py-0.5 rounded text-xs" style={{ border: '0.5px solid rgba(255,255,255,0.4)', color: 'rgba(255,255,255,0.6)', fontSize: '10px' }}>
                            HD
                        </span>
                    </div>

                    {/* Genres */}
                    <div className="flex flex-wrap gap-1 mt-1">
                        {movie.genre.slice(0, 2).map((g, i) => (
                            <span key={i} className="text-xs" style={{ color: '#b3b3b3' }}>
                                {g}{i < Math.min(movie.genre.length, 2) - 1 ? ' •' : ''}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
