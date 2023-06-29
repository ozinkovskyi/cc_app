import { IUser } from '../models/storeModels/IUser'
import { AxiosResponse } from 'axios'
import api from './apiService'

export default class UserService {
   static fetchUsers(): Promise<AxiosResponse<IUser[]>> {
      return api.get<IUser[]>('/user/test')
   }
}
