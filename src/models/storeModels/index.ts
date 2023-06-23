import { IDialogState } from './IDialog'
import { IModalState } from './IModal'

export interface IGlobalState {
   dialog: IDialogState
   modal: IModalState
}
