import { ProfileData } from '../../models/storeModels/IProfile'
import api from '../apiService'

export const updateProfile = async (newData: ProfileData) => {
   try {
      const response = await api.put(`/profile`, newData)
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
