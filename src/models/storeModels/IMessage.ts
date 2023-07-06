export type Role = 'user' | 'assistant' | 'system'

export interface IMessage {
   id: string
   user_id: string
   conversation_id: number
   text: string
   createdAt: string
   updatedAt: string
   role: Role
}

export interface IMessageState {
   messages: IMessage[]
   loading: boolean
   error: string | null
}
