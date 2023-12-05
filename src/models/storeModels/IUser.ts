export interface IUser {
   email: string
   isActivated: boolean
   id: string
}

export interface IUserState {
   isDemo: boolean
   isAuth: boolean
   user: IUser | null
   loading: boolean
   error: object | null
}
