export interface IListItem {
   dialogName: string
   messages: string[]
}

export interface IConversationState {
   list: IListItem[]
}
