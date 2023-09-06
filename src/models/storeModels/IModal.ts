import { FormEvent, MouseEventHandler } from 'react'

export interface IModalBody {
   title: string | null
   children: any | null
}

export interface IModalState {
   open: boolean
   type: ModalType | null
   onClick?: (() => void) | null
   modalBody: IModalBody
}

export type ModalType =
   | 'CREATE_CONVERSATION'
   | 'DELETE_CONVERSATION'
   | 'DELETE_MESSAGE'
   | 'BUG_REPORT'

export enum ModalTypes {
   CREATE_CONVERSATION = 'CREATE_CONVERSATION',
   DELETE_CONVERSATION = 'DELETE_CONVERSATION',
   DELETE_MESSAGE = 'DELETE_MESSAGE',
   BUG_REPORT = 'BUG_REPORT',
}
