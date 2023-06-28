export interface IMessage {
   id: number
   user_id: number
   conversation_id: number
   text: string
   createdAt: string
   updatedAt: string
}

export interface IMessageState {
   messages: IMessage[]
   loading: boolean
   error: string | null
}

export interface IGetMessagesParams {
   conversation_id: number
}
