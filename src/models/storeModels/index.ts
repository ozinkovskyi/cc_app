import { IConversationState } from './IConveration'
import { IMessageState } from './IMessage'
import { IModalState } from './IModal'

export interface IGlobalState {
   conversation: IConversationState
   modal: IModalState
   message: IMessageState
}
