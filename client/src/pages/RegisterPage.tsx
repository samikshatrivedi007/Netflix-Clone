import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight, Eye, EyeOff, Globe } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'



const FOOTER_LINKS = [
    ['FAQ', 'Investor Relations', 'Privacy', 'Speed Test'],
    ['Help Centre', 'Jobs', 'Cookie Preferences', 'Legal Notices'],
    ['Account', 'Ways to Watch', 'Corporate Information', 'Only on Netflix'],
    ['Media Centre', 'Terms of Use', 'Contact Us'],
]

export const RegisterPage = () => {
    const [step, setStep] = useState<'landing' | 'register'>('landing')
    const [landingEmail, setLandingEmail] = useState('')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const { register } = useAuth()
    const navigate = useNavigate()

    const handleGetStarted = (e: React.FormEvent) => {
        e.preventDefault()
        if (!landingEmail || !landingEmail.includes('@')) {
            toast.error('Please enter a valid email address', {
                style: { background: '#1f1f1f', color: '#fff', border: '1px solid #3d3d3d' },
            })
            return
        }
        setEmail(landingEmail)
        setStep('register')
    }

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!name || !email || !password) { toast.error('Please fill in all fields'); return }
        if (password !== confirmPassword) { toast.error('Passwords do not match'); return }
        if (password.length < 6) { toast.error('Password must be at least 6 characters'); return }
        setIsLoading(true)
        try {
            await register({ name, email, password })
            navigate('/')
        } catch (error: unknown) {
            const err = error as { response?: { data?: { message?: string } } }
            toast.error(err?.response?.data?.message || 'Registration failed')
        } finally {
            setIsLoading(false)
        }
    }

    // Password strength
    const strength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3
    const strengthColors = ['', '#E50914', '#e5a109', '#46d369']
    const strengthLabels = ['', 'Weak', 'Fair', 'Strong']

    return (
        <div className="min-h-screen flex flex-col" style={{ background: '#000' }}>

            {/* ═══════════════════════════════════════════ */}
            {/* HERO SECTION                                */}
            {/* ═══════════════════════════════════════════ */}
            <div
                className="relative flex flex-col"
                style={{ minHeight: '100vh' }}
            >
                {/* Background — movie collage grid */}
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: 'url("https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920&h=1080&fit=crop&q=80")',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                />

                {/* Dark gradients */}
                <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.6)' }} />
                <div className="absolute inset-0" style={{
                    background: 'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.85) 90%, #000 100%)',
                }} />

                {/* Top navbar */}
                <nav className="relative z-10 flex items-center justify-between px-6 md:px-16 py-6">
                    <span className="text-4xl font-black" style={{ color: '#E50914', letterSpacing: '-2px', fontFamily: 'Arial Black, sans-serif' }}>
                        NETFLIX
                    </span>
                    <div className="flex items-center gap-3">
                        <button
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded text-sm text-white"
                            style={{ border: '1px solid rgba(255,255,255,0.6)' }}
                        >
                            <Globe size={14} />
                            English
                            <ChevronRight size={12} className="rotate-90" />
                        </button>
                        <Link
                            to="/login"
                            className="px-4 py-1.5 rounded text-sm font-semibold text-white"
                            style={{ background: '#E50914' }}
                        >
                            Sign In
                        </Link>
                        <Link
                            to="/register"
                            className="px-4 py-1.5 rounded text-sm font-semibold"
                            style={{ background: 'transparent', border: '1.5px solid white', color: 'white' }}
                        >
                            Sign Up
                        </Link>
                    </div>
                </nav>

                {/* Hero content — vertically centered in full viewport */}
                <div className="relative z-10 flex flex-col items-center justify-center text-center px-4" style={{ minHeight: 'calc(100vh - 88px)' }}>
                    <h1 className="text-white font-black leading-tight mb-4"
                        style={{ fontSize: 'clamp(2rem, 6vw, 3.5rem)', textShadow: '2px 2px 8px rgba(0,0,0,0.8)', maxWidth: '800px' }}>
                        Unlimited movies,<br />TV shows, and more
                    </h1>
                    <p className="text-white text-xl font-semibold mb-2" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.8)' }}>
                        Starts at ₹149. Cancel at any time.
                    </p>
                    <p className="text-white text-lg mb-6" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.8)' }}>
                        Ready to watch? Enter your email to create or restart your membership.
                    </p>

                    {/* Email + Get Started / Register form */}
                    {step === 'landing' ? (
                        <form onSubmit={handleGetStarted} className="flex w-full max-w-2xl gap-2">
                            <input
                                type="email"
                                placeholder="Email address"
                                value={landingEmail}
                                onChange={(e) => setLandingEmail(e.target.value)}
                                className="flex-1 px-5 py-4 text-white text-base outline-none rounded"
                                style={{
                                    background: 'rgba(22,22,22,0.75)',
                                    border: '1px solid rgba(255,255,255,0.4)',
                                    backdropFilter: 'blur(4px)',
                                }}
                                required
                            />
                            <button
                                type="submit"
                                className="flex items-center gap-2 font-bold text-white rounded px-6 py-4 text-lg whitespace-nowrap hover:opacity-90 transition-opacity"
                                style={{ background: '#E50914' }}
                            >
                                Get Started <ChevronRight size={22} />
                            </button>
                        </form>
                    ) : (
                        /* Register form — shown after Get Started */
                        <div className="w-full max-w-sm">
                            <div
                                className="p-8 rounded-lg"
                                style={{ background: 'rgba(0,0,0,0.82)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.08)' }}
                            >
                                <h2 className="text-white text-2xl font-bold mb-1">Create your account</h2>
                                <p className="text-sm mb-6" style={{ color: '#b3b3b3' }}>Almost there! Fill in your details.</p>

                                <form onSubmit={handleRegister} className="space-y-3">
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="netflix-input"
                                        required
                                    />
                                    <input
                                        type="email"
                                        placeholder="Email address"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="netflix-input"
                                        required
                                    />
                                    <div>
                                        <div className="relative">
                                            <input
                                                type={showPassword ? 'text' : 'password'}
                                                placeholder="Password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                className="netflix-input pr-12"
                                                required
                                            />
                                            <button
                                                type="button"
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                                                onClick={() => setShowPassword(!showPassword)}
                                            >
                                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                            </button>
                                        </div>
                                        {password && (
                                            <div className="flex items-center gap-2 mt-1.5">
                                                <div className="flex-1 flex gap-1">
                                                    {[1, 2, 3].map((i) => (
                                                        <div key={i} className="h-1 flex-1 rounded"
                                                            style={{ background: i <= strength ? strengthColors[strength] : '#3d3d3d', transition: 'background 0.3s' }} />
                                                    ))}
                                                </div>
                                                <span className="text-xs" style={{ color: strengthColors[strength] }}>{strengthLabels[strength]}</span>
                                            </div>
                                        )}
                                    </div>
                                    <input
                                        type="password"
                                        placeholder="Confirm Password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="netflix-input"
                                        required
                                    />
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full py-4 rounded font-bold text-white text-base flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                                        style={{ background: '#E50914', opacity: isLoading ? 0.7 : 1 }}
                                    >
                                        {isLoading
                                            ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                            : 'Create Account'
                                        }
                                    </button>
                                </form>

                                <p className="text-center text-sm mt-4" style={{ color: '#b3b3b3' }}>
                                    Already have an account?{' '}
                                    <Link to="/login" className="text-white font-semibold hover:underline">Sign in</Link>
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* ═══════════════════════════════════════════ */}
            {/* FOOTER                                      */}
            {/* ═══════════════════════════════════════════ */}
            <footer style={{ background: '#000', borderTop: '8px solid #222' }}>
                <div className="max-w-5xl mx-auto px-8 py-12">
                    {/* CTA row at top of footer (matches real Netflix) */}
                    <div className="mb-10">
                        <p className="text-base mb-4" style={{ color: '#d2d2d2' }}>
                            Ready to watch? Enter your email to create or restart your membership.
                        </p>
                        <form onSubmit={handleGetStarted} className="flex gap-2 max-w-xl">
                            <input
                                type="email"
                                placeholder="Email address"
                                value={landingEmail}
                                onChange={(e) => setLandingEmail(e.target.value)}
                                className="flex-1 px-4 py-3 text-white rounded outline-none text-sm"
                                style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.3)' }}
                            />
                            <button
                                type="submit"
                                className="flex items-center gap-1 px-5 py-3 rounded font-bold text-white text-sm whitespace-nowrap"
                                style={{ background: '#E50914' }}
                            >
                                Get Started <ChevronRight size={18} />
                            </button>
                        </form>
                    </div>

                    {/* Phone */}
                    <p className="text-base mb-6" style={{ color: '#b3b3b3' }}>
                        Questions? Call{' '}
                        <a href="tel:000-800-919-1743" className="hover:underline" style={{ color: '#b3b3b3' }}>
                            000-800-919-1743
                        </a>
                    </p>

                    {/* Footer links — 4 column grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-3 mb-8">
                        {FOOTER_LINKS.map((col, ci) => (
                            <div key={ci} className="flex flex-col gap-3">
                                {col.map((link) => (
                                    <a
                                        key={link}
                                        href="#"
                                        className="text-sm hover:underline"
                                        style={{ color: '#b3b3b3' }}
                                    >
                                        {link}
                                    </a>
                                ))}
                            </div>
                        ))}
                    </div>

                    {/* Language selector */}
                    <button
                        className="flex items-center gap-2 px-4 py-2 rounded text-sm mb-6"
                        style={{ border: '1px solid rgba(255,255,255,0.4)', color: '#d2d2d2' }}
                    >
                        <Globe size={16} />
                        English
                        <ChevronRight size={14} className="rotate-90" />
                    </button>

                    <p className="text-xs" style={{ color: '#808080' }}>Netflix India</p>
                    <p className="text-sm mt-4 text-center" style={{ color: '#555' }}>
                        Made with <span style={{ color: '#E50914' }}>♥</span> by <span className="text-white font-medium">Samiksha Trivedi</span>
                    </p>
                </div>
            </footer>
        </div>
    )
}
