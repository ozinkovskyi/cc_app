export interface IAddMessageParams {
   conversationId: number
   text: string
}

export interface IRemoveMessageResponse {
   conversationId: number
   messageId: number
}

export interface IRemoveMessageParams {
   messageId: number
   message: string
}

export interface IGetMessagesParams {
   conversation_id: number
}
