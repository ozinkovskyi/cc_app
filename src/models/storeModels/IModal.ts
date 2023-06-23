export interface IModalBody {
   title: string | null
   children: any | null
}

export interface IModalState {
   open: boolean
   type: any | null
   onClick?: (() => void) | null
   modalBody: IModalBody
}

export type ModalTypes = 'LOGIN' | 'SIGNUP'
