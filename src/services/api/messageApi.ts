import { IGetMessagesParams } from '../../models/storeModels/IMessage'
import api from '../apiService'

export const createMessage = async (conversationId: number, text: string) => {
   return api.post('/message', { text, conversation_id: conversationId })
}

export const getAllMessages = async (conversationId: number) => {
   const params: IGetMessagesParams = {
      conversation_id: conversationId,
   }

   return api.get('/message', { params })
}

export const deleteMessage = (conversationId: number, messageId: number) => {
   return api.delete('/message', { data: { conversationId, id: messageId } })
}
