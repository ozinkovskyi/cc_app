import { IInterlocutorOption } from '../../models/storeModels/IConveration'
import api from '../apiService'

export const getInterlocutorsOptions = async (name: string) => {
   return api.get('/conversation/options', { params: { name } })
}
export const createConversation = async (interlocutor: IInterlocutorOption) => {
   return api.post('/conversation', { interlocutor })
}

export const getAllConversations = async () => {
   return api.get('/conversation')
}

export const deleteConversation = (id: string) => {
   return api.delete('/conversation', { data: { id } })
}
