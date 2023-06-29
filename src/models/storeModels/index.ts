import { IConversationState } from './IConveration'
import { IMessageState } from './IMessage'
import { IModalState } from './IModal'
import { IUserState } from './IUser'

export interface IGlobalState {
   conversation: IConversationState
   modal: IModalState
   message: IMessageState
   user: IUserState
}
