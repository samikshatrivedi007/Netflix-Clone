import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Edit, Trash2, X, Upload, ArrowLeft, Film } from 'lucide-react'
import type { Movie, MovieFormData } from '../types'
import { movieService } from '../services/movie.service'
import { MOVIE_CATEGORIES } from '../types'
import { Navbar } from '../components/Navbar'
import toast from 'react-hot-toast'

const GENRES = ['Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 'Documentary', 'Drama', 'Horror', 'Music', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller']

const defaultForm: MovieFormData = {
    title: '',
    description: '',
    thumbnail: '',
    bannerImage: '',
    videoUrl: '',
    trailerUrl: '',
    category: 'trending',
    genre: [],
    duration: 90,
    releaseYear: new Date().getFullYear(),
    rating: 7.0,
    cast: [],
    director: '',
    isFeatured: false,
}

export const AdminDashboard = () => {
    const navigate = useNavigate()
    const [movies, setMovies] = useState<Movie[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [editingMovie, setEditingMovie] = useState<Movie | null>(null)
    const [form, setForm] = useState<MovieFormData>(defaultForm)
    const [formLoading, setFormLoading] = useState(false)
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
    const [castInput, setCastInput] = useState('')

    useEffect(() => {
        fetchMovies()
    }, [])

    const fetchMovies = async () => {
        setIsLoading(true)
        try {
            const data = await movieService.getAll()
            setMovies(data.movies)
        } catch {
            toast.error('Failed to load movies')
        } finally {
            setIsLoading(false)
        }
    }

    const openAddForm = () => {
        setEditingMovie(null)
        setForm(defaultForm)
        setCastInput('')
        setShowForm(true)
    }

    const openEditForm = (movie: Movie) => {
        setEditingMovie(movie)
        setForm({
            title: movie.title,
            description: movie.description,
            thumbnail: movie.thumbnail,
            bannerImage: movie.bannerImage,
            videoUrl: movie.videoUrl,
            trailerUrl: movie.trailerUrl || '',
            category: movie.category,
            genre: movie.genre,
            duration: movie.duration,
            releaseYear: movie.releaseYear,
            rating: movie.rating,
            cast: movie.cast || [],
            director: movie.director || '',
            isFeatured: movie.isFeatured,
        })
        setCastInput((movie.cast || []).join(', '))
        setShowForm(true)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setFormLoading(true)
        try {
            const castArray = castInput.split(',').map((s) => s.trim()).filter(Boolean)
            const data = { ...form, cast: castArray }

            if (editingMovie) {
                await movieService.update(editingMovie._id, data)
                toast.success('Movie updated!')
            } else {
                await movieService.create(data)
                toast.success('Movie created!')
            }

            setShowForm(false)
            await fetchMovies()
        } catch {
            toast.error('Failed to save movie')
        } finally {
            setFormLoading(false)
        }
    }

    const handleDelete = async (id: string) => {
        try {
            await movieService.delete(id)
            setMovies((prev) => prev.filter((m) => m._id !== id))
            toast.success('Movie deleted')
            setDeleteConfirm(null)
        } catch {
            toast.error('Failed to delete')
        }
    }

    const toggleGenre = (genre: string) => {
        setForm((prev) => ({
            ...prev,
            genre: prev.genre.includes(genre) ? prev.genre.filter((g) => g !== genre) : [...prev.genre, genre],
        }))
    }

    return (
        <div style={{ background: '#141414', minHeight: '100vh' }}>
            <Navbar />
            <div className="pt-24 px-4 md:px-12 pb-16">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <button onClick={() => navigate('/')} className="text-white hover:text-gray-300 transition-colors">
                            <ArrowLeft size={20} />
                        </button>
                        <div>
                            <h1 className="text-white text-3xl font-black">Admin Panel</h1>
                            <p style={{ color: '#b3b3b3' }} className="text-sm">{movies.length} movies in database</p>
                        </div>
                    </div>
                    <button onClick={openAddForm} className="btn-netflix">
                        <Plus size={18} />
                        Add Movie
                    </button>
                </div>

                {/* Stats cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: 'Total Movies', value: movies.length, color: '#E50914' },
                        { label: 'Featured', value: movies.filter((m) => m.isFeatured).length, color: '#f5c518' },
                        { label: 'Avg Rating', value: (movies.reduce((a, b) => a + b.rating, 0) / (movies.length || 1)).toFixed(1), color: '#46d369' },
                        { label: 'Categories', value: new Set(movies.map((m) => m.category)).size, color: '#54b9c5' },
                    ].map((stat) => (
                        <div key={stat.label} className="p-5 rounded-xl" style={{ background: '#1f1f1f', border: '1px solid #3d3d3d' }}>
                            <p className="text-3xl font-black" style={{ color: stat.color }}>{stat.value}</p>
                            <p className="text-sm mt-1" style={{ color: '#b3b3b3' }}>{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Movie table */}
                {isLoading ? (
                    <div className="space-y-3">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div key={i} className="skeleton h-16 rounded-lg" />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-xl overflow-hidden" style={{ border: '1px solid #3d3d3d' }}>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead style={{ background: '#1f1f1f', borderBottom: '1px solid #3d3d3d' }}>
                                    <tr>
                                        {['Movie', 'Category', 'Year', 'Rating', 'Views', 'Featured', 'Actions'].map((h) => (
                                            <th key={h} className="text-left px-4 py-3 font-semibold" style={{ color: '#b3b3b3' }}>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {movies.map((movie, idx) => (
                                        <tr
                                            key={movie._id}
                                            style={{ background: idx % 2 === 0 ? '#141414' : '#181818', borderBottom: '1px solid #2d2d2d' }}
                                        >
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-3">
                                                    <img src={movie.thumbnail} alt={movie.title} className="w-14 h-8 object-cover rounded" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }} />
                                                    <div>
                                                        <p className="text-white font-semibold">{movie.title}</p>
                                                        <p className="text-xs" style={{ color: '#808080' }}>{movie.genre.join(', ')}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3">
                                                <span className="px-2 py-0.5 rounded text-xs font-medium" style={{ background: 'rgba(229,9,20,0.15)', color: '#E50914', border: '1px solid rgba(229,9,20,0.3)' }}>
                                                    {movie.category}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-white">{movie.releaseYear}</td>
                                            <td className="px-4 py-3">
                                                <span className="font-semibold" style={{ color: '#f5c518' }}>⭐ {movie.rating.toFixed(1)}</span>
                                            </td>
                                            <td className="px-4 py-3" style={{ color: '#b3b3b3' }}>{movie.viewCount.toLocaleString()}</td>
                                            <td className="px-4 py-3">
                                                <span className={`text-xs font-semibold px-2 py-0.5 rounded`} style={{
                                                    background: movie.isFeatured ? 'rgba(70,211,105,0.15)' : 'rgba(255,255,255,0.08)',
                                                    color: movie.isFeatured ? '#46d369' : '#808080',
                                                    border: `1px solid ${movie.isFeatured ? 'rgba(70,211,105,0.3)' : 'rgba(255,255,255,0.1)'}`,
                                                }}>
                                                    {movie.isFeatured ? 'Yes' : 'No'}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        className="p-1.5 rounded hover:bg-white/10 text-white transition-colors"
                                                        onClick={() => openEditForm(movie)}
                                                    >
                                                        <Edit size={14} />
                                                    </button>
                                                    <button
                                                        className="p-1.5 rounded hover:bg-red-900/30 transition-colors"
                                                        style={{ color: '#E50914' }}
                                                        onClick={() => setDeleteConfirm(movie._id)}
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {movies.length === 0 && !isLoading && (
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                        <Film size={64} style={{ color: '#3d3d3d' }} className="mb-4" />
                        <h2 className="text-white text-xl font-bold mb-2">No movies yet</h2>
                        <p style={{ color: '#b3b3b3' }} className="mb-6">Add your first movie to get started</p>
                        <button onClick={openAddForm} className="btn-netflix">
                            <Plus size={18} />
                            Add First Movie
                        </button>
                    </div>
                )}
            </div>

            {/* Delete Confirm Modal */}
            {deleteConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.8)' }}>
                    <div className="p-8 rounded-xl text-center max-w-sm" style={{ background: '#1f1f1f', border: '1px solid #3d3d3d' }}>
                        <Trash2 size={40} style={{ color: '#E50914' }} className="mx-auto mb-4" />
                        <h3 className="text-white text-xl font-bold mb-2">Delete Movie?</h3>
                        <p style={{ color: '#b3b3b3' }} className="mb-6">This action cannot be undone.</p>
                        <div className="flex gap-3">
                            <button
                                className="flex-1 py-3 rounded font-semibold text-white hover:bg-white/10 transition-colors"
                                style={{ border: '1px solid #3d3d3d' }}
                                onClick={() => setDeleteConfirm(null)}
                            >
                                Cancel
                            </button>
                            <button
                                className="flex-1 py-3 rounded font-semibold text-white transition-colors"
                                style={{ background: '#E50914' }}
                                onClick={() => handleDelete(deleteConfirm)}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Add/Edit Form Slide-in */}
            {showForm && (
                <div className="fixed inset-0 z-50 flex" style={{ background: 'rgba(0,0,0,0.7)' }}>
                    <div className="ml-auto w-full max-w-2xl h-full overflow-y-auto" style={{ background: '#1f1f1f', borderLeft: '1px solid #3d3d3d' }}>
                        <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: '#3d3d3d' }}>
                            <h2 className="text-white text-xl font-bold">{editingMovie ? 'Edit Movie' : 'Add Movie'}</h2>
                            <button onClick={() => setShowForm(false)} className="text-white hover:text-gray-300">
                                <X size={22} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            {/* Title */}
                            <div>
                                <label className="block text-sm font-medium text-white mb-1">Title *</label>
                                <input
                                    type="text"
                                    value={form.title}
                                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                                    className="netflix-input text-sm"
                                    required
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-medium text-white mb-1">Description *</label>
                                <textarea
                                    value={form.description}
                                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                                    className="netflix-input text-sm resize-none"
                                    rows={3}
                                    required
                                />
                            </div>

                            {/* Category + Rating row */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-white mb-1">Category *</label>
                                    <select
                                        value={form.category}
                                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                                        className="netflix-input text-sm"
                                        style={{ cursor: 'pointer' }}
                                    >
                                        {MOVIE_CATEGORIES.map((c) => (
                                            <option key={c.value} value={c.value}>{c.label}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-white mb-1">Rating (0-10)</label>
                                    <input
                                        type="number"
                                        min={0}
                                        max={10}
                                        step={0.1}
                                        value={form.rating}
                                        onChange={(e) => setForm({ ...form, rating: parseFloat(e.target.value) })}
                                        className="netflix-input text-sm"
                                    />
                                </div>
                            </div>

                            {/* Year + Duration */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-white mb-1">Release Year</label>
                                    <input
                                        type="number"
                                        min={1900}
                                        max={2030}
                                        value={form.releaseYear}
                                        onChange={(e) => setForm({ ...form, releaseYear: parseInt(e.target.value) })}
                                        className="netflix-input text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-white mb-1">Duration (min)</label>
                                    <input
                                        type="number"
                                        min={1}
                                        value={form.duration}
                                        onChange={(e) => setForm({ ...form, duration: parseInt(e.target.value) })}
                                        className="netflix-input text-sm"
                                    />
                                </div>
                            </div>

                            {/* Thumbnail URL */}
                            <div>
                                <label className="block text-sm font-medium text-white mb-1">Thumbnail URL *</label>
                                <input
                                    type="url"
                                    value={form.thumbnail}
                                    onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
                                    className="netflix-input text-sm"
                                    placeholder="https://..."
                                    required
                                />
                            </div>

                            {/* Banner URL */}
                            <div>
                                <label className="block text-sm font-medium text-white mb-1">Banner Image URL *</label>
                                <input
                                    type="url"
                                    value={form.bannerImage}
                                    onChange={(e) => setForm({ ...form, bannerImage: e.target.value })}
                                    className="netflix-input text-sm"
                                    placeholder="https://..."
                                    required
                                />
                            </div>

                            {/* Video URL */}
                            <div>
                                <label className="block text-sm font-medium text-white mb-1">
                                    <span className="flex items-center gap-1.5"><Upload size={14} /> Video URL *</span>
                                </label>
                                <input
                                    type="url"
                                    value={form.videoUrl}
                                    onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
                                    className="netflix-input text-sm"
                                    placeholder="https://... (Cloudinary or CDN URL)"
                                    required
                                />
                            </div>

                            {/* Director */}
                            <div>
                                <label className="block text-sm font-medium text-white mb-1">Director</label>
                                <input
                                    type="text"
                                    value={form.director}
                                    onChange={(e) => setForm({ ...form, director: e.target.value })}
                                    className="netflix-input text-sm"
                                />
                            </div>

                            {/* Cast */}
                            <div>
                                <label className="block text-sm font-medium text-white mb-1">Cast (comma-separated)</label>
                                <input
                                    type="text"
                                    value={castInput}
                                    onChange={(e) => setCastInput(e.target.value)}
                                    className="netflix-input text-sm"
                                    placeholder="Actor 1, Actor 2, ..."
                                />
                            </div>

                            {/* Genres */}
                            <div>
                                <label className="block text-sm font-medium text-white mb-2">Genres</label>
                                <div className="flex flex-wrap gap-2">
                                    {GENRES.map((g) => (
                                        <button
                                            key={g}
                                            type="button"
                                            onClick={() => toggleGenre(g)}
                                            className="px-3 py-1 rounded-full text-sm font-medium transition-all"
                                            style={{
                                                background: form.genre.includes(g) ? '#E50914' : 'rgba(255,255,255,0.05)',
                                                color: form.genre.includes(g) ? 'white' : '#b3b3b3',
                                                border: `1px solid ${form.genre.includes(g) ? '#E50914' : '#3d3d3d'}`,
                                            }}
                                        >
                                            {g}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Featured */}
                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    id="featured"
                                    checked={form.isFeatured}
                                    onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                                    className="w-4 h-4 accent-red-600"
                                />
                                <label htmlFor="featured" className="text-white text-sm cursor-pointer">
                                    Set as Featured (shown in Hero Banner)
                                </label>
                            </div>

                            {/* Submit */}
                            <div className="flex gap-3 pt-4 border-t" style={{ borderColor: '#3d3d3d' }}>
                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    className="flex-1 py-3 rounded font-semibold text-white hover:bg-white/10 transition-colors"
                                    style={{ border: '1px solid #3d3d3d' }}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={formLoading}
                                    className="flex-1 btn-netflix justify-center py-3"
                                    style={{ opacity: formLoading ? 0.7 : 1 }}
                                >
                                    {formLoading ? (
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    ) : editingMovie ? 'Update Movie' : 'Add Movie'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
