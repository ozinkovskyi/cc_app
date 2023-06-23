import { IUser } from '../models/IUser'
import { AxiosResponse } from 'axios'
import api from './apiService'

export default class UserService {
   static fetchUsers(): Promise<AxiosResponse<IUser[]>> {
      return api.get<IUser[]>('/user/test')
   }
}
