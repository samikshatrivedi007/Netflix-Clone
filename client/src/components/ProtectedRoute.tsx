import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

interface ProtectedRouteProps {
    children: React.ReactNode
    adminOnly?: boolean
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, adminOnly = false }) => {
    const { isAuthenticated, isLoading, user } = useAuth()

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen" style={{ background: '#141414' }}>
                <div className="flex flex-col items-center gap-4">
                    <span style={{ color: '#E50914', fontSize: '2rem', fontWeight: 900, letterSpacing: '-1px' }}>NETFLIX</span>
                    <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#E50914', borderTopColor: 'transparent' }} />
                </div>
            </div>
        )
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    if (adminOnly && user?.role !== 'admin') {
        return <Navigate to="/" replace />
    }

    return <>{children}</>
}
