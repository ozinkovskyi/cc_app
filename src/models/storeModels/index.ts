import { IDialogState } from './IDialog'
import { IModalState } from './IModal'

export interface IGlobalState {
   conversation: IDialogState
   modal: IModalState
}
