import { useState, useEffect } from 'react'
import type { Movie } from '../types'
import { movieService } from '../services/movie.service'
import { Navbar } from '../components/Navbar'
import { HeroBanner } from '../components/HeroBanner'
import { MovieRow } from '../components/MovieRow'
import { useMyList } from '../hooks/useMyList'
import { useWatchHistory } from '../hooks/useWatchHistory'

interface RowState {
    movies: Movie[]
    isLoading: boolean
}

export const HomePage = () => {
    const [featured, setFeatured] = useState<Movie | null>(null)
    const [featuredLoading, setFeaturedLoading] = useState(true)
    const [trending, setTrending] = useState<RowState>({ movies: [], isLoading: true })
    const [popular, setPopular] = useState<RowState>({ movies: [], isLoading: true })
    const [topRated, setTopRated] = useState<RowState>({ movies: [], isLoading: true })
    const [action, setAction] = useState<RowState>({ movies: [], isLoading: true })
    const [comedy, setComedy] = useState<RowState>({ movies: [], isLoading: true })
    const [recommendations, setRecommendations] = useState<RowState>({ movies: [], isLoading: false })

    const { myList } = useMyList()
    const { watchHistory } = useWatchHistory()

    useEffect(() => {
        // Fetch featured
        movieService.getFeatured()
            .then(setFeatured)
            .catch(() => { })
            .finally(() => setFeaturedLoading(false))

        // Fetch all rows
        movieService.getTrending()
            .then((movies) => setTrending({ movies, isLoading: false }))
            .catch(() => setTrending({ movies: [], isLoading: false }))

        movieService.getPopular()
            .then((movies) => setPopular({ movies, isLoading: false }))
            .catch(() => setPopular({ movies: [], isLoading: false }))

        movieService.getTopRated()
            .then((movies) => setTopRated({ movies, isLoading: false }))
            .catch(() => setTopRated({ movies: [], isLoading: false }))

        movieService.getByCategory('action')
            .then((movies) => setAction({ movies, isLoading: false }))
            .catch(() => setAction({ movies: [], isLoading: false }))

        movieService.getByCategory('comedy')
            .then((movies) => setComedy({ movies, isLoading: false }))
            .catch(() => setComedy({ movies: [], isLoading: false }))

        movieService.getRecommendations()
            .then((movies) => setRecommendations({ movies, isLoading: false }))
            .catch(() => setRecommendations({ movies: [], isLoading: false }))
    }, [])

    const continueWatching = watchHistory
        .filter((h) => h.progress > 0 && h.movie)
        .map((h) => h.movie)

    return (
        <div style={{ background: '#141414', minHeight: '100vh' }}>
            <Navbar />

            {/* Hero Banner */}
            <HeroBanner movie={featured} isLoading={featuredLoading} />

            {/* Movie Rows */}
            <div className="relative z-10 pb-16" style={{ marginTop: '-80px' }}>
                {/* Continue Watching */}
                {continueWatching.length > 0 && (
                    <MovieRow title="Continue Watching" movies={continueWatching} />
                )}

                {/* Recommendations */}
                {recommendations.movies.length > 0 && (
                    <MovieRow title="Recommended For You" movies={recommendations.movies} isLoading={recommendations.isLoading} />
                )}

                <MovieRow title="Trending Now" movies={trending.movies} isLoading={trending.isLoading} />
                <MovieRow title="Popular on Netflix" movies={popular.movies} isLoading={popular.isLoading} />
                <MovieRow title="Top Rated" movies={topRated.movies} isLoading={topRated.isLoading} />
                <MovieRow title="Action & Adventure" movies={action.movies} isLoading={action.isLoading} />
                <MovieRow title="Comedy" movies={comedy.movies} isLoading={comedy.isLoading} />

                {/* My List */}
                {myList.length > 0 && (
                    <MovieRow title="My List" movies={myList} />
                )}
            </div>
        </div>
    )
}
