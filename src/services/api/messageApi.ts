import { IGetMessagesParams } from '../../models/response/messageResponse'
import api from '../apiService'

const url = '/message'

export const createMessage = async (conversationId: number, text: string) => {
   return api.post(url, { text, conversation_id: conversationId })
}

export const getAllMessages = async (conversationId: number) => {
   const params: IGetMessagesParams = {
      conversation_id: conversationId,
   }
   return api.get(url, { params })
}

export const deleteMessage = async (
   conversationId: number,
   messageId: number
) => {
   const data = { conversation_id: conversationId, id: messageId }
   await api.delete(url, { data })
}
