import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteWatchlist } from '../services/api'

function formatDate(isoString) {
  if (!isoString) return '—'
  const d = new Date(isoString)
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function WatchlistTable({ items, isLoading, error }) {
  const queryClient = useQueryClient()
  const deleteMutation = useMutation({
    mutationFn: (id) => deleteWatchlist(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['watchlist'] })
    },
  })

  const handleDelete = (id, symbol) => {
    if (window.confirm(`Remove ${symbol} from watchlist?`)) {
      deleteMutation.mutate(id)
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
      </div>
    )
  }

  if (error) {
    const msg = error.response?.data?.message || error.message || 'Failed to load watchlist'
    return (
      <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-red-700">
        {msg}
      </div>
    )
  }

  if (!items?.length) {
    return (
      <div className="rounded-lg bg-slate-50 border border-slate-200 p-8 text-center text-slate-600">
        No symbols in your watchlist. Add one above.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 shadow">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Symbol</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Added</th>
            <th className="px-4 py-3 text-right text-sm font-semibold text-slate-700">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-200">
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-medium text-slate-900">{item.symbol}</td>
              <td className="px-4 py-3 text-slate-600 text-sm">{formatDate(item.addedAt)}</td>
              <td className="px-4 py-3 text-right">
                <button
                  type="button"
                  onClick={() => handleDelete(item.id, item.symbol)}
                  disabled={deleteMutation.isPending}
                  className="px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg disabled:opacity-50"
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
