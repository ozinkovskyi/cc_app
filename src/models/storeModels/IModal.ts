import { FormEvent } from 'react'

export interface IModalBody {
   title: string | null
   children: any | null
}

export interface IModalState {
   open: boolean
   type: ModalType | null
   onClick?: ((e: FormEvent) => void) | null
   modalBody: IModalBody
}

export type ModalType = 'CREATE_CONVERSATION' | 'DELETE_CONVERSATION'

export enum ModalTypes {
   CREATE_CONVERSATION = 'CREATE_CONVERSATION',
   DELETE_CONVERSATION = 'DELETE_CONVERSATION',
}
