import { FormEvent } from 'react'

export interface IModalBody {
   title: string | null
   children: any | null
}

export interface IModalState {
   open: boolean
   type: ModalTypes | null
   onClick?: ((e: FormEvent) => void) | null
   modalBody: IModalBody
}

export type ModalTypes = 'LOGIN' | 'SIGNUP' | 'CREATE_CONVERSATION'
