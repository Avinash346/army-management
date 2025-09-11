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

export const assignmentService = {
  getAssignments: async (filters) => {
    const response = await api.get('/assignments', { params: filters })
    return response.data
  },

  createAssignment: async (assignmentData) => {
    const response = await api.post('/assignments', assignmentData)
    return response.data
  },

  updateAssignment: async (id, assignmentData) => {
    const response = await api.put(`/assignments/${id}`, assignmentData)
    return response.data
  },

  deleteAssignment: async (id) => {
    const response = await api.delete(`/assignments/${id}`)
    return response.data
  },

  getExpenditures: async (filters) => {
    const response = await api.get('/expenditures', { params: filters })
    return response.data
  },

  createExpenditure: async (expenditureData) => {
    const response = await api.post('/expenditures', expenditureData)
    return response.data
  },

  updateExpenditure: async (id, expenditureData) => {
    const response = await api.put(`/expenditures/${id}`, expenditureData)
    return response.data
  },

  deleteExpenditure: async (id) => {
    const response = await api.delete(`/expenditures/${id}`)
    return response.data
  }
}
