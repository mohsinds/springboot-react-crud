import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../hooks/useAuth'
import { WatchlistTable } from '../components/WatchlistTable'
import { getWatchlist, addWatchlist } from '../services/api'

export function Watchlist() {
  const { user } = useAuth()
  const [symbol, setSymbol] = useState('')
  const queryClient = useQueryClient()

  const { data: items = [], isLoading, error } = useQuery({
    queryKey: ['watchlist'],
    queryFn: async () => {
      const res = await getWatchlist()
      return res.data
    },
  })

  const addMutation = useMutation({
    mutationFn: (s) => addWatchlist(s),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['watchlist'] })
      setSymbol('')
    },
  })

  const handleAdd = (e) => {
    e.preventDefault()
    const s = symbol.trim().toUpperCase()
    if (!s) return
    addMutation.mutate(s)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-1">
          Welcome, {user?.username}
        </h1>
        <p className="text-slate-600 mb-6">Manage your cryptocurrency watchlist.</p>

        <form onSubmit={handleAdd} className="flex gap-2 mb-6">
          <input
            type="text"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
            placeholder="e.g. BTC, ETH"
            className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 uppercase"
            maxLength={20}
          />
          <button
            type="submit"
            disabled={addMutation.isPending || !symbol.trim()}
            className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {addMutation.isPending ? 'Adding...' : 'Add'}
          </button>
        </form>
        {addMutation.isError && (
          <p className="text-red-600 text-sm mb-4">
            {addMutation.error?.response?.data?.message || 'Failed to add symbol'}
          </p>
        )}

        <WatchlistTable items={items} isLoading={isLoading} error={error} />
      </div>
    </div>
  )
}
