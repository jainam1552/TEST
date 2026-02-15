import axios from 'axios'

const API_BASE_URL = 'https://dummyjson.com'

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Auth API
export const authAPI = {
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials)
    return response.data
  },
  register: async (userData) => {
    const response = await api.post('/users/add', userData)
    return response.data
  },
}

// Products API
export const productsAPI = {
  getAll: async (skip = 0, limit = 30) => {
    const response = await api.get(`/products?skip=${skip}&limit=${limit}`)
    return response.data
  },
  getById: async (id) => {
    const response = await api.get(`/products/${id}`)
    return response.data
  },
}

// CRUD API (using dummyjson users endpoint as example)
export const crudAPI = {
  getAll: async () => {
    const response = await api.get('/users')
    return response.data
  },
  getById: async (id) => {
    const response = await api.get(`/users/${id}`)
    return response.data
  },
  create: async (data) => {
    const response = await api.post('/users/add', data)
    return response.data
  },
  update: async (id, data) => {
    const response = await api.put(`/users/${id}`, data)
    return response.data
  },
  delete: async (id) => {
    const response = await api.delete(`/users/${id}`)
    return response.data
  },
}

export default api

