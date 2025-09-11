// API Configuration
const getApiBaseUrl = () => {
  // In production, use environment variable or default to your backend Vercel URL
  if (import.meta.env.PROD) {
    return import.meta.env.VITE_API_BASE_URL || 'https://army-management-backend.vercel.app'
  }
  
  // In development, use localhost
  return 'http://localhost:5000'
}

export const API_BASE_URL = getApiBaseUrl()
export const API_ENDPOINTS = {
  AUTH: `${API_BASE_URL}/api/auth`,
  DASHBOARD: `${API_BASE_URL}/api/dashboard`,
  PURCHASES: `${API_BASE_URL}/api/purchases`,
  TRANSFERS: `${API_BASE_URL}/api/transfers`,
  ASSIGNMENTS: `${API_BASE_URL}/api/assignments`,
  EXPENDITURES: `${API_BASE_URL}/api/expenditures`,
  HEALTH: `${API_BASE_URL}/api/health`
}
