import axios from 'axios'

function getAuthToken() {
  try {
    const storedToken = localStorage.getItem('CAPWORDS_token')
    if (storedToken) {
      return JSON.parse(storedToken)
    }
  } catch (error) {
    console.error('Failed to parse stored token:', error)
  }

  return localStorage.getItem('token') || localStorage.getItem('capwords_token') || ''
}

function getBaseUrl() {
  const envBaseUrl = (import.meta.env.VITE_API_BASE_URL || '').trim()

  if (envBaseUrl) {
    return envBaseUrl
  }

  if (import.meta.env.PROD) {
    console.warn('VITE_API_BASE_URL is not configured in production, falling back to /api.')
  }

  return '/api'
}

const service = axios.create({
  baseURL: getBaseUrl(),
  timeout: 15000
})

service.interceptors.request.use(
  config => {
    const token = getAuthToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    config.headers['X-User-Type'] = 'child'
    return config
  },
  error => Promise.reject(error)
)

service.interceptors.response.use(
  response => response.data,
  error => {
    const detail = error.response?.data?.detail
    const backendError = error.response?.data?.error

    let message = detail || backendError || 'Request failed, please try again.'

    if (error.message?.includes('timeout')) {
      message = 'Request timed out, please try again.'
    } else if (!error.response) {
      message = 'Network error, please check the backend connection.'
    }

    return Promise.reject(new Error(message))
  }
)

export default service
