import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

export const NotFoundPage = () => (
    <div
        className="min-h-screen flex flex-col items-center justify-center text-center"
        style={{ background: '#141414' }}
    >
        <h1 className="text-9xl font-black" style={{ color: '#E50914' }}>404</h1>
        <h2 className="text-white text-3xl font-bold mt-4 mb-2">Lost your way?</h2>
        <p style={{ color: '#b3b3b3' }} className="text-lg mb-8 max-w-md">
            Sorry, we can't find that page. You'll find lots to explore on the home screen.
        </p>
        <Link to="/" className="btn-netflix text-base">
            <Home size={18} />
            Netflix Home
        </Link>
    </div>
)
