import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, Bell, ChevronDown, LogOut, Settings, User, Home, Film, TrendingUp, Heart, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const NAV_LINKS = [
    { label: 'Home', to: '/', icon: <Home size={14} />, section: 'home' },
    { label: 'TV Shows', to: '/?category=drama', icon: null, section: 'drama' },
    { label: 'Movies', to: '/?category=action', icon: <Film size={14} />, section: 'action' },
    { label: 'New & Popular', to: '/?category=trending', icon: <TrendingUp size={14} />, section: 'trending' },
    { label: 'My List', to: '/?section=mylist', icon: <Heart size={14} />, section: 'mylist' },
]

const NOTIFICATIONS = [
    {
        id: 1,
        title: 'New on Netflix',
        message: 'Inception is now trending. Watch it before everyone else!',
        time: '2m ago',
        unread: true,
        thumb: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=60&h=40&fit=crop',
    },
    {
        id: 2,
        title: 'Continue Watching',
        message: 'You left off The Dark Knight at 45 minutes. Resume now.',
        time: '1h ago',
        unread: true,
        thumb: 'https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=60&h=40&fit=crop',
    },
    {
        id: 3,
        title: 'Recommended for you',
        message: 'Based on your watch history, you might enjoy Interstellar.',
        time: '3h ago',
        unread: false,
        thumb: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=60&h=40&fit=crop',
    },
    {
        id: 4,
        title: 'New Movie Added',
        message: 'Dune: Part Two has been added to the collection.',
        time: '1d ago',
        unread: false,
        thumb: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=60&h=40&fit=crop',
    },
]

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [searchOpen, setSearchOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const [showDropdown, setShowDropdown] = useState(false)
    const [showNotifications, setShowNotifications] = useState(false)
    const [notifications, setNotifications] = useState(NOTIFICATIONS)
    const [activeLink, setActiveLink] = useState('home')
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const notifRef = useRef<HTMLDivElement>(null)
    const profileRef = useRef<HTMLDivElement>(null)

    const unreadCount = notifications.filter((n) => n.unread).length

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Close dropdowns on outside click
    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
                setShowNotifications(false)
            }
            if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
                setShowDropdown(false)
            }
        }
        document.addEventListener('mousedown', handleClick)
        return () => document.removeEventListener('mousedown', handleClick)
    }, [])

    const handleLogout = async () => {
        await logout()
        navigate('/login')
    }

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        if (searchQuery.trim()) {
            navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`)
            setSearchQuery('')
            setSearchOpen(false)
        }
    }

    const markAllRead = () => {
        setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
    }

    const dismissNotification = (id: number, e: React.MouseEvent) => {
        e.stopPropagation()
        setNotifications((prev) => prev.filter((n) => n.id !== id))
    }

    return (
        <nav
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-16 py-4 transition-all duration-500"
            style={{
                background: isScrolled
                    ? 'rgba(20, 20, 20, 0.98)'
                    : 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)',
                backdropFilter: isScrolled ? 'blur(10px)' : 'none',
                borderBottom: isScrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
            }}
        >
            {/* Left: Logo + Links */}
            <div className="flex items-center gap-8">
                <Link to="/" className="flex-shrink-0" onClick={() => setActiveLink('home')}>
                    <span className="text-2xl font-black tracking-tight select-none" style={{ color: '#E50914', letterSpacing: '-1px' }}>
                        NETFLIX
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-5">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.label}
                            to={link.to}
                            className="text-sm font-medium transition-all relative"
                            style={{ color: activeLink === link.section ? 'white' : 'rgba(255,255,255,0.75)' }}
                            onClick={() => setActiveLink(link.section)}
                        >
                            {link.label}
                            {activeLink === link.section && (
                                <span
                                    className="absolute -bottom-1 left-0 right-0 h-0.5 rounded"
                                    style={{ background: '#E50914' }}
                                />
                            )}
                        </Link>
                    ))}
                    {user?.role === 'admin' && (
                        <Link
                            to="/admin"
                            className="text-sm font-semibold px-3 py-1 rounded"
                            style={{ color: '#E50914', border: '1px solid #E50914' }}
                        >
                            Admin
                        </Link>
                    )}
                </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-4">
                {/* Search */}
                <form onSubmit={handleSearch} className="flex items-center">
                    {searchOpen ? (
                        <div
                            className="flex items-center gap-2 px-3 py-1.5 rounded"
                            style={{ border: '1px solid rgba(255,255,255,0.6)', background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(10px)' }}
                        >
                            <Search size={14} className="text-white opacity-70" />
                            <input
                                autoFocus
                                type="text"
                                placeholder="Titles, people, genres"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onBlur={() => { if (!searchQuery) setSearchOpen(false) }}
                                className="bg-transparent text-white text-sm outline-none w-44 placeholder-gray-400"
                            />
                        </div>
                    ) : (
                        <button
                            type="button"
                            onClick={() => setSearchOpen(true)}
                            className="text-white opacity-80 hover:opacity-100 transition-opacity hover:scale-110"
                        >
                            <Search size={20} />
                        </button>
                    )}
                </form>

                {/* Notification Bell */}
                <div className="relative" ref={notifRef}>
                    <button
                        className="text-white opacity-80 hover:opacity-100 transition-all hover:scale-110 relative"
                        onClick={() => { setShowNotifications(!showNotifications); setShowDropdown(false) }}
                    >
                        <Bell size={20} />
                        {unreadCount > 0 && (
                            <span
                                className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full flex items-center justify-center text-white font-bold"
                                style={{ background: '#E50914', fontSize: '9px' }}
                            >
                                {unreadCount}
                            </span>
                        )}
                    </button>

                    {showNotifications && (
                        <div
                            className="absolute right-0 top-full mt-3 w-80 rounded-lg overflow-hidden shadow-2xl fade-in"
                            style={{ background: '#1a1a1a', border: '1px solid #3d3d3d' }}
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: '#3d3d3d' }}>
                                <h3 className="text-white font-bold text-sm">Notifications</h3>
                                {unreadCount > 0 && (
                                    <button
                                        onClick={markAllRead}
                                        className="text-xs hover:underline"
                                        style={{ color: '#54b9c5' }}
                                    >
                                        Mark all as read
                                    </button>
                                )}
                            </div>

                            {/* Notification list */}
                            <div style={{ maxHeight: '360px', overflowY: 'auto' }}>
                                {notifications.length === 0 ? (
                                    <div className="py-8 text-center" style={{ color: '#b3b3b3' }}>
                                        <Bell size={32} className="mx-auto mb-2 opacity-30" />
                                        <p className="text-sm">No notifications</p>
                                    </div>
                                ) : (
                                    notifications.map((notif) => (
                                        <div
                                            key={notif.id}
                                            className="flex items-start gap-3 px-4 py-3 hover:bg-white/5 transition-colors cursor-pointer relative"
                                            style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
                                        >
                                            {/* Unread dot */}
                                            {notif.unread && (
                                                <div
                                                    className="absolute left-1.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
                                                    style={{ background: '#E50914' }}
                                                />
                                            )}
                                            {/* Thumbnail */}
                                            <img
                                                src={notif.thumb}
                                                alt=""
                                                className="w-14 h-10 object-cover rounded flex-shrink-0 mt-0.5"
                                            />
                                            {/* Content */}
                                            <div className="flex-1 min-w-0">
                                                <p className="text-white text-xs font-semibold mb-0.5">{notif.title}</p>
                                                <p className="text-xs leading-snug" style={{ color: '#b3b3b3' }}>{notif.message}</p>
                                                <p className="text-xs mt-1" style={{ color: '#808080' }}>{notif.time}</p>
                                            </div>
                                            {/* Dismiss */}
                                            <button
                                                onClick={(e) => dismissNotification(notif.id, e)}
                                                className="flex-shrink-0 text-gray-500 hover:text-white transition-colors mt-0.5"
                                            >
                                                <X size={12} />
                                            </button>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Profile Dropdown */}
                <div className="relative" ref={profileRef}>
                    <button
                        className="flex items-center gap-1"
                        onClick={() => { setShowDropdown(!showDropdown); setShowNotifications(false) }}
                    >
                        <div
                            className="w-8 h-8 rounded flex items-center justify-center text-white text-sm font-bold"
                            style={{ background: 'linear-gradient(135deg, #E50914, #b20710)' }}
                        >
                            {user?.name?.[0]?.toUpperCase() || 'U'}
                        </div>
                        <ChevronDown
                            size={14}
                            className="text-white transition-transform duration-200"
                            style={{ transform: showDropdown ? 'rotate(180deg)' : 'rotate(0deg)' }}
                        />
                    </button>

                    {showDropdown && (
                        <div
                            className="absolute right-0 top-full mt-2 w-56 rounded-md overflow-hidden shadow-2xl fade-in"
                            style={{ background: '#1f1f1f', border: '1px solid #3d3d3d' }}
                        >
                            {/* Profile info */}
                            <div className="px-4 py-3 border-b" style={{ borderColor: '#3d3d3d' }}>
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-md flex items-center justify-center text-white font-bold text-sm"
                                        style={{ background: 'linear-gradient(135deg, #E50914, #b20710)' }}>
                                        {user?.name?.[0]?.toUpperCase()}
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-white">{user?.name}</p>
                                        <p className="text-xs" style={{ color: '#b3b3b3' }}>{user?.email}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="py-1">
                                <Link
                                    to="/"
                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white hover:bg-white/10 transition-colors"
                                    onClick={() => setShowDropdown(false)}
                                >
                                    <User size={15} />
                                    Account
                                </Link>
                                <Link
                                    to="/?section=mylist"
                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white hover:bg-white/10 transition-colors"
                                    onClick={() => setShowDropdown(false)}
                                >
                                    <Heart size={15} />
                                    My List
                                </Link>
                                <Link
                                    to="/?section=history"
                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white hover:bg-white/10 transition-colors"
                                    onClick={() => setShowDropdown(false)}
                                >
                                    <Film size={15} />
                                    Watch History
                                </Link>
                                {user?.role === 'admin' && (
                                    <Link
                                        to="/admin"
                                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white hover:bg-white/10 transition-colors"
                                        onClick={() => setShowDropdown(false)}
                                    >
                                        <Settings size={15} />
                                        Admin Panel
                                    </Link>
                                )}
                                <hr style={{ borderColor: '#3d3d3d', margin: '4px 0' }} />
                                <button
                                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-white/10 transition-colors"
                                    style={{ color: '#E50914' }}
                                    onClick={handleLogout}
                                >
                                    <LogOut size={15} />
                                    Sign Out of Netflix
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    )
}
