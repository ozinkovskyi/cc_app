export interface ProfileData {
   username?: string
   avatar?: string
   bio?: string
}

export interface IProfileState {
   username: string | null
   avatar: string | null
   bio: string | null
   status: 'idle' | 'loading' | 'failed'
   error: string | null
}
