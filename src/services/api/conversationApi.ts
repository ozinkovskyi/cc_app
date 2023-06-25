import api from '../apiService'

export const createConversation = async (
   userId: number,
   interlocutor: string
) => {
   return api.post('/conversation', { user_id: userId, interlocutor })
}

export const getAllConversations = async () => {
   return api.get('/conversation')
}

export const deleteConversation = (conversationId: number) => {
   return api.delete('/conversation', { data: { conversationId } })
}
