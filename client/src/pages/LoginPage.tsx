import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'



export const LoginPage = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!email || !password) { toast.error('Please fill in all fields'); return }
        setIsLoading(true)
        try {
            await login({ email, password })
            navigate('/')
        } catch (error: unknown) {
            const err = error as { response?: { data?: { message?: string } } }
            toast.error(err?.response?.data?.message || 'Invalid email or password')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div
            className="min-h-screen flex flex-col"
            style={{
                backgroundImage: 'url("https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=1920&h=1080&fit=crop&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            {/* Dark overlay */}
            <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.55)' }} />

            {/* Top navbar */}
            <nav className="relative z-10 flex items-center justify-between" style={{ padding: '20px 48px' }}>
                <Link to="/register">
                    <span className="text-4xl font-black" style={{ color: '#E50914', letterSpacing: '-2px', fontFamily: 'Arial Black, sans-serif' }}>
                        NETFLIX
                    </span>
                </Link>
                <Link
                    to="/login"
                    className="text-sm font-semibold text-white"
                    style={{ background: '#E50914', padding: '8px 20px', borderRadius: '4px' }}
                >
                    Sign In
                </Link>
            </nav>

            {/* Sign-in form */}
            <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-8" style={{ minHeight: 'calc(100vh - 88px)' }}>
                <div
                    className="w-full max-w-sm p-10 rounded-md"
                    style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(10px)' }}
                >
                    <h1 className="text-white text-3xl font-bold mb-7 text-center">Sign In</h1>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="email"
                            placeholder="Email or phone number"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="netflix-input"
                            autoComplete="email"
                            required
                        />
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="netflix-input pr-12"
                                autoComplete="current-password"
                                required
                            />
                            <button
                                type="button"
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-4 rounded font-bold text-white text-base flex items-center justify-center hover:opacity-90 transition-opacity mt-6"
                            style={{ background: '#E50914', opacity: isLoading ? 0.7 : 1 }}
                        >
                            {isLoading
                                ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                : 'Sign In'
                            }
                        </button>

                        <div className="flex items-center justify-between text-sm" style={{ color: '#b3b3b3' }}>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="accent-red-600 w-4 h-4" />
                                Remember me
                            </label>
                            <a href="#" className="hover:underline" style={{ color: '#b3b3b3' }}>Need help?</a>
                        </div>
                    </form>

                    <div className="mt-8">
                        <p style={{ color: '#727272' }}>
                            New to Netflix?{' '}
                            <Link to="/register" className="text-white font-semibold hover:underline">
                                Sign up now.
                            </Link>
                        </p>
                    </div>
                </div>
            </div>


            {/* FOOTER */}
            <footer style={{ background: 'rgba(0,0,0,0.82)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 48px' }}>

                    {/* Phone */}
                    <p className="text-sm mb-6" style={{ color: '#b3b3b3' }}>
                        Questions? Call{' '}
                        <a href="tel:000-800-919-1743" className="hover:underline" style={{ color: '#b3b3b3' }}>
                            000-800-919-1743
                        </a>
                    </p>

                    {/* 4-column link grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px 24px', marginBottom: '28px' }}>
                        {[
                            ['FAQ', 'Investor Relations', 'Privacy', 'Speed Test'],
                            ['Help Centre', 'Jobs', 'Cookie Preferences', 'Legal Notices'],
                            ['Account', 'Ways to Watch', 'Corporate Information', 'Only on Netflix'],
                            ['Media Centre', 'Terms of Use', 'Contact Us'],
                        ].map((col, ci) => (
                            <div key={ci} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {col.map((link) => (
                                    <a key={link} href="#" className="hover:underline"
                                        style={{ color: '#b3b3b3', fontSize: '13px', textDecoration: 'none' }}>
                                        {link}
                                    </a>
                                ))}
                            </div>
                        ))}
                    </div>

                    {/* Bottom row */}
                    <p className="text-sm mb-1" style={{ color: '#808080' }}>Netflix India</p>
                    <p className="text-sm mt-3" style={{ color: '#555', textAlign: 'center' }}>
                        Made with <span style={{ color: '#E50914' }}>♥</span> by{' '}
                        <span style={{ color: 'white', fontWeight: 600 }}>Samiksha Trivedi</span>
                    </p>
                    <p className="text-xs mt-3" style={{ color: '#555', lineHeight: '1.5' }}>
                        This page is protected by Google reCAPTCHA to ensure you're not a bot.{' '}
                        <a href="#" className="hover:underline" style={{ color: '#737373' }}>Learn more.</a>
                    </p>

                </div>
            </footer>

        </div>
    )
}
