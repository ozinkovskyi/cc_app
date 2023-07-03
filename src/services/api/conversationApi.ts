import api from '../apiService'

export const createConversation = async (interlocutor: string) => {
   return api.post('/conversation', { interlocutor })
}

export const getAllConversations = async () => {
   return api.get('/conversation')
}

export const deleteConversation = (conversationId: string) => {
   return api.delete('/conversation', { data: { conversationId } })
}
