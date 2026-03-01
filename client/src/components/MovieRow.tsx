import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Movie } from '../types'
import { MovieCard } from './MovieCard'
import { MovieModal } from './MovieModal'

interface MovieRowProps {
    title: string
    movies: Movie[]
    isLoading?: boolean
}

const SKELETON_COUNT = 6

export const MovieRow = ({ title, movies, isLoading }: MovieRowProps) => {
    const rowRef = useRef<HTMLDivElement>(null)
    const [showLeftBtn, setShowLeftBtn] = useState(false)
    const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null)

    const slide = (direction: 'left' | 'right') => {
        if (rowRef.current) {
            const scrollAmount = rowRef.current.clientWidth * 0.75
            rowRef.current.scrollBy({
                left: direction === 'right' ? scrollAmount : -scrollAmount,
                behavior: 'smooth',
            })
        }
    }

    const handleScroll = () => {
        if (rowRef.current) {
            setShowLeftBtn(rowRef.current.scrollLeft > 0)
        }
    }

    if (isLoading) {
        return (
            <div className="mb-8 px-4 md:px-16">
                <div className="skeleton h-5 w-48 rounded mb-4" />
                <div className="flex gap-2 overflow-hidden">
                    {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                        <div key={i} className="skeleton flex-shrink-0 rounded" style={{ width: '220px', height: '130px' }} />
                    ))}
                </div>
            </div>
        )
    }

    if (!movies || movies.length === 0) return null

    return (
        <div className="mb-8 group/row">
            <h2 className="text-white font-bold text-xl mb-3 px-4 md:px-16 flex items-center gap-2">
                <span className="hover:text-gray-200 transition-colors">{title}</span>
                <button
                    className="text-sm font-medium flex items-center gap-0.5 opacity-0 group-hover/row:opacity-100 transition-all hover:gap-1.5"
                    style={{ color: '#54b9c5' }}
                    onClick={() => {
                        if (rowRef.current) {
                            rowRef.current.scrollTo({ left: rowRef.current.scrollWidth, behavior: 'smooth' })
                        }
                    }}
                >
                    Explore All
                    <span style={{ fontSize: '16px' }}>&rsaquo;</span>
                </button>
                <span className="ml-auto pr-4 text-sm opacity-0 group-hover/row:opacity-60 transition-opacity" style={{ color: '#b3b3b3' }}>
                    {movies.length} titles
                </span>
            </h2>

            <div className="relative">
                {/* Left scroll button */}
                {showLeftBtn && (
                    <button
                        className="absolute left-2 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-24 rounded opacity-0 group-hover/row:opacity-100 transition-opacity hover:scale-110"
                        style={{ background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.2)' }}
                        onClick={() => slide('left')}
                    >
                        <ChevronLeft size={24} className="text-white" />
                    </button>
                )}

                {/* Movie cards */}
                <div
                    ref={rowRef}
                    className="flex gap-2 overflow-x-scroll hide-scrollbar px-4 md:px-16 pb-4"
                    onScroll={handleScroll}
                    style={{ scrollbarWidth: 'none' }}
                >
                    {movies.map((movie) => (
                        <MovieCard key={movie._id} movie={movie} onMoreInfo={() => setSelectedMovie(movie)} />
                    ))}
                </div>

                {/* Right scroll button */}
                <button
                    className="absolute right-2 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-24 rounded opacity-0 group-hover/row:opacity-100 transition-opacity hover:scale-110"
                    style={{ background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.2)' }}
                    onClick={() => slide('right')}
                >
                    <ChevronRight size={24} className="text-white" />
                </button>
            </div>

            {/* Movie modal */}
            {selectedMovie && (
                <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
            )}
        </div>
    )
}
