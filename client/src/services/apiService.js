import api from '../api/axios'
import { buildQueryString, handleApiError } from '../api/helpers'

export const apiService = {
  async get(endpoint, params = {}) {
    try {
      const response = await api.get(`${endpoint}${buildQueryString(params)}`)
      return response.data
    } catch (error) {
      throw new Error(handleApiError(error), { cause: error })
    }
  },

  async post(endpoint, payload) {
    try {
      const response = await api.post(endpoint, payload)
      return response.data
    } catch (error) {
      throw new Error(handleApiError(error), { cause: error })
    }
  },

  async put(endpoint, payload) {
    try {
      const response = await api.put(endpoint, payload)
      return response.data
    } catch (error) {
      throw new Error(handleApiError(error), { cause: error })
    }
  },

  async delete(endpoint) {
    try {
      const response = await api.delete(endpoint)
      return response.data
    } catch (error) {
      throw new Error(handleApiError(error), { cause: error })
    }
  },
}
