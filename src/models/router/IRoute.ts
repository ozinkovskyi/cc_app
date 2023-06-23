import React from 'react'
export interface IRoute {
   path: string
   component: React.ComponentType
   exact?: boolean
}

export const ROUTES = {
   HOME: '/' as const,
   LOGIN: '/login' as const,
   SIGNUP: '/signup' as const,
}
