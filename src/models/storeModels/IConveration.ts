export interface IListItem {
   id: number
   user_id: number

   interlocutor: string
   createdAt: string
   updatedAt: string
}

export interface IConversationState {
   list: IListItem[]
}
