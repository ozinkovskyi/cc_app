import { AuthResponse } from '../../models/response/authResponse'
import { AxiosResponse } from 'axios'
import api from '../apiService'

export const registration = async (
   email: string,
   password: string
): Promise<AxiosResponse<AuthResponse>> => {
   try {
      return await api.post<AuthResponse>('/registration', { email, password })
   } catch (e) {
      console.error(e)
      return Promise.reject(e)
   }
}

export const login = async (
   email: string,
   password: string
): Promise<AxiosResponse<AuthResponse>> => {
   try {
      return await api.post<AuthResponse>('/user/login', {
         email,
         password,
      })
   } catch (e) {
      console.error(e)
      return Promise.reject(e)
   }
}

export const logout = async (): Promise<void> => {
   try {
      return await api.post('/logout')
   } catch (e) {
      console.error(e)
      throw e
   }
}
