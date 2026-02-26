import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/auth'
    }
    return Promise.reject(error)
  }
)

export const login = (username, email, password) =>
  api.post('/auth/login', { username, email, password })

export const signup = (username, email, password) =>
  api.post('/auth/signup', { username, email, password })

export const getWatchlist = () => api.get('/watchlist')

export const addWatchlist = (symbol) => api.post('/watchlist', { symbol })

export const deleteWatchlist = (id) => api.delete(`/watchlist/${id}`)

export const getWatchlistItem = (id) => api.get(`/watchlist/${id}`)

export default api
