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

export const purchaseService = {
  getPurchases: async (filters) => {
    const response = await api.get('/purchases', { params: filters })
    return response.data
  },

  createPurchase: async (purchaseData) => {
    const response = await api.post('/purchases', purchaseData)
    return response.data
  },

  updatePurchase: async (id, purchaseData) => {
    const response = await api.put(`/purchases/${id}`, purchaseData)
    return response.data
  },

  deletePurchase: async (id) => {
    const response = await api.delete(`/purchases/${id}`)
    return response.data
  }
}
