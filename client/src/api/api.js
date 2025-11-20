import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Candidates API
export const getCandidates = async (params = {}) => {
  try {
    const response = await api.get('/candidates', { params })
    return response.data
  } catch (error) {
    throw error.response?.data || error
  }
}

export const createCandidate = async (formData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/candidates`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    return response.data
  } catch (error) {
    throw error.response?.data || error
  }
}

export const updateCandidateStatus = async (id, status) => {
  try {
    const response = await api.put(`/candidates/${id}/status`, { status })
    return response.data
  } catch (error) {
    throw error.response?.data || error
  }
}

export const deleteCandidate = async (id) => {
  try {
    const response = await api.delete(`/candidates/${id}`)
    return response.data
  } catch (error) {
    throw error.response?.data || error
  }
}

export default api