import { IConversationState } from './IConveration'
import { IModalState } from './IModal'

export interface IGlobalState {
   conversation: IConversationState
   modal: IModalState
}
