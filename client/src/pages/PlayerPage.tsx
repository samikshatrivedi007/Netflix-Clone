import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Play, Pause, Volume2, VolumeX, Maximize, Settings } from 'lucide-react'
import type { Movie } from '../types'
import { movieService } from '../services/movie.service'
import { useWatchHistory } from '../hooks/useWatchHistory'

export const PlayerPage = () => {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const videoRef = useRef<HTMLVideoElement>(null)
    const progressRef = useRef<HTMLDivElement>(null)
    const controlsTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

    const [movie, setMovie] = useState<Movie | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [isPlaying, setIsPlaying] = useState(false)
    const [isMuted, setIsMuted] = useState(false)
    const [volume, setVolume] = useState(1)
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(0)
    const [showControls, setShowControls] = useState(true)
    const [quality] = useState('HD')

    const { recordWatch } = useWatchHistory()

    useEffect(() => {
        if (!id) return
        movieService.getById(id)
            .then((m) => { setMovie(m); setIsLoading(false) })
            .catch(() => navigate('/'))
    }, [id, navigate])

    // Auto-play on load
    useEffect(() => {
        if (!movie || !videoRef.current) return
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => { })
    }, [movie])

    // Record watch history on play
    useEffect(() => {
        if (!id || !isPlaying) return
        const interval = setInterval(() => {
            if (videoRef.current) {
                recordWatch(id, Math.floor(videoRef.current.currentTime))
            }
        }, 30000) // every 30s
        return () => clearInterval(interval)
    }, [id, isPlaying, recordWatch])

    const hideControlsAfterDelay = useCallback(() => {
        if (controlsTimerRef.current) clearTimeout(controlsTimerRef.current)
        controlsTimerRef.current = setTimeout(() => {
            if (isPlaying) setShowControls(false)
        }, 3000)
    }, [isPlaying])

    const handleMouseMove = () => {
        setShowControls(true)
        hideControlsAfterDelay()
    }

    const togglePlay = () => {
        if (!videoRef.current) return
        if (isPlaying) {
            videoRef.current.pause()
            setIsPlaying(false)
        } else {
            videoRef.current.play()
            setIsPlaying(true)
        }
    }

    const toggleMute = () => {
        if (!videoRef.current) return
        videoRef.current.muted = !isMuted
        setIsMuted(!isMuted)
    }

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const v = parseFloat(e.target.value)
        setVolume(v)
        if (videoRef.current) videoRef.current.volume = v
        setIsMuted(v === 0)
    }

    const handleTimeUpdate = () => {
        if (videoRef.current) setCurrentTime(videoRef.current.currentTime)
    }

    const handleLoadedMetadata = () => {
        if (videoRef.current) setDuration(videoRef.current.duration)
    }

    const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!progressRef.current || !videoRef.current) return
        const rect = progressRef.current.getBoundingClientRect()
        const x = e.clientX - rect.left
        const pct = Math.max(0, Math.min(x / rect.width, 1))
        videoRef.current.currentTime = pct * duration
    }

    const handleFullscreen = () => {
        if (document.fullscreenElement) {
            document.exitFullscreen()
        } else {
            document.documentElement.requestFullscreen()
        }
    }

    const formatTime = (s: number) => {
        const h = Math.floor(s / 3600)
        const m = Math.floor((s % 3600) / 60)
        const sec = Math.floor(s % 60)
        if (h > 0) return `${h}:${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`
        return `${m}:${sec.toString().padStart(2, '0')}`
    }

    const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen" style={{ background: '#000' }}>
                <div className="text-center">
                    <span className="text-2xl font-black" style={{ color: '#E50914' }}>NETFLIX</span>
                    <div className="mt-4 w-8 h-8 mx-auto border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#E50914', borderTopColor: 'transparent' }} />
                </div>
            </div>
        )
    }

    if (!movie) return null

    return (
        <div
            className="relative w-full h-screen overflow-hidden"
            style={{ background: '#000' }}
            onMouseMove={handleMouseMove}
        >
            {/* Video */}
            <video
                ref={videoRef}
                src={movie.videoUrl}
                className="w-full h-full object-contain"
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => { setIsPlaying(false); if (id) recordWatch(id, Math.floor(duration)) }}
                onClick={togglePlay}
            />

            {/* Controls overlay */}
            <div
                className="absolute inset-0 flex flex-col justify-between transition-opacity duration-300"
                style={{ opacity: showControls ? 1 : 0 }}
            >
                {/* Top bar */}
                <div
                    className="flex items-center gap-4 px-6 pt-6 pb-16"
                    style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 100%)' }}
                >
                    <button
                        className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors"
                        onClick={() => { if (id) recordWatch(id, Math.floor(currentTime)); navigate('/') }}
                    >
                        <ArrowLeft size={24} />
                        <span className="font-medium">Back</span>
                    </button>
                    <div className="flex-1">
                        <h1 className="text-white font-bold text-lg">{movie.title}</h1>
                        <p className="text-sm" style={{ color: '#b3b3b3' }}>{movie.releaseYear} • {movie.duration} min</p>
                    </div>
                    <span className="text-xs font-semibold px-2 py-1 rounded" style={{ border: '1px solid rgba(255,255,255,0.5)', color: 'white' }}>
                        {quality}
                    </span>
                </div>

                {/* Center play/pause on click feedback */}
                <div className="flex-1 flex items-center justify-center cursor-none" onClick={togglePlay} />

                {/* Bottom controls */}
                <div
                    className="px-6 pb-6 pt-16"
                    style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)' }}
                >
                    {/* Progress bar */}
                    <div
                        ref={progressRef}
                        className="w-full h-1 rounded cursor-pointer group mb-4"
                        style={{ background: 'rgba(255,255,255,0.3)' }}
                        onClick={handleSeek}
                    >
                        <div
                            className="h-full rounded relative transition-all"
                            style={{ width: `${progressPct}%`, background: '#E50914' }}
                        >
                            <div
                                className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                style={{ background: '#E50914', transform: 'translate(50%, -50%)' }}
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Play/Pause */}
                        <button className="text-white hover:scale-110 transition-transform" onClick={togglePlay}>
                            {isPlaying ? <Pause size={24} fill="white" /> : <Play size={24} fill="white" />}
                        </button>

                        {/* Volume */}
                        <div className="flex items-center gap-2">
                            <button className="text-white hover:scale-110 transition-transform" onClick={toggleMute}>
                                {isMuted || volume === 0 ? <VolumeX size={22} /> : <Volume2 size={22} />}
                            </button>
                            <input
                                type="range"
                                min={0}
                                max={1}
                                step={0.05}
                                value={isMuted ? 0 : volume}
                                onChange={handleVolumeChange}
                                className="w-20 cursor-pointer accent-white h-1"
                            />
                        </div>

                        {/* Time */}
                        <span className="text-sm text-white">
                            {formatTime(currentTime)} / {formatTime(duration)}
                        </span>

                        <div className="flex-1" />

                        {/* Settings */}
                        <button className="text-white hover:scale-110 transition-transform">
                            <Settings size={20} />
                        </button>

                        {/* Fullscreen */}
                        <button className="text-white hover:scale-110 transition-transform" onClick={handleFullscreen}>
                            <Maximize size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
