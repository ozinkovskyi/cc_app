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

export type ModalType = 'LOGIN' | 'SIGNUP' | 'CREATE_CONVERSATION'

export enum ModalTypes {
   LOGIN = 'LOGIN',
   SIGNUP = 'SIGNUP',
   CREATE_CONVERSATION = 'CREATE_CONVERSATION',
}
