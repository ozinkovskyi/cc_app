import { ProfileData } from '../../models/storeModels/IProfile'
import api from '../apiService'

export const updateProfile = async (data: ProfileData) => {
   try {
      console.log(data, 'data args API ')
      const response = await api.put(`/profile`, data)
      return response.data
   } catch (e) {
      console.error(e)
      return Promise.reject(e)
   }
}

export const getProfile = async () => {
   try {
      return api.get('/profile')
   } catch (e) {
      console.error(e)
      return Promise.reject(e)
   }
}
