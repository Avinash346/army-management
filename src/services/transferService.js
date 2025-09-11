import axios from 'axios'
import { API_BASE_URL } from '../config/api'

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const transferService = {
  getTransfers: async (filters) => {
    const response = await api.get('/transfers', { params: filters })
    return response.data
  },

  createTransfer: async (transferData) => {
    const response = await api.post('/transfers', transferData)
    return response.data
  },

  updateTransfer: async (id, transferData) => {
    const response = await api.put(`/transfers/${id}`, transferData)
    return response.data
  },

  deleteTransfer: async (id) => {
    const response = await api.delete(`/transfers/${id}`)
    return response.data
  }
}
