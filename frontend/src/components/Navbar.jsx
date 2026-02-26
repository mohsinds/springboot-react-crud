import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()

  return (
    <nav className="bg-slate-800 text-white shadow">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-semibold text-lg">
          Crypto Watchlist
        </Link>
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <span className="text-slate-300 text-sm">{user?.username}</span>
              <Link
                to="/watchlist"
                className="text-slate-200 hover:text-white text-sm font-medium"
              >
                Watchlist
              </Link>
              <button
                onClick={logout}
                className="px-3 py-1.5 rounded-lg bg-slate-600 hover:bg-slate-500 text-sm font-medium"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/auth"
              className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-medium"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
