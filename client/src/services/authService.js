import api from '../api/axios'
import { handleApiError } from '../api/helpers'

export const authService = {
  async login(payload) {
    try {
      const response = await api.post('/auth/login', payload)
      return response.data
    } catch (error) {
      throw new Error(handleApiError(error), { cause: error })
    }
  },

  async signup(payload) {
    try {
      const response = await api.post('/auth/signup', payload)
      return response.data
    } catch (error) {
      throw new Error(handleApiError(error), { cause: error })
    }
  },

  async forgotPassword(email) {
    try {
      const response = await api.post('/auth/forgot-password', { email })
      return response.data
    } catch (error) {
      throw new Error(handleApiError(error), { cause: error })
    }
  },
}
