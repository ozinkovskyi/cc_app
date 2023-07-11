import React, { ReactNode, RefObject } from 'react'
import { useScrollToRef } from '../../hooks'

interface HomeContextProps {
   createRef: (id: string) => RefObject<HTMLDivElement>
   scrollToRef: (id: string) => void
}

const HomeContext = React.createContext<HomeContextProps>({
   createRef: () => {
      throw new Error('createRef function is not implemented')
   },
   scrollToRef: () => {
      throw new Error('scrollToRef function is not implemented')
   },
})

interface HomeProviderProps {
   children: ReactNode
}

function HomeProvider({ children }: HomeProviderProps) {
   const { createRef, scrollToRef } = useScrollToRef()

   return (
      <HomeContext.Provider value={{ createRef, scrollToRef }}>
         {children}
      </HomeContext.Provider>
   )
}

export { HomeContext, HomeProvider }
