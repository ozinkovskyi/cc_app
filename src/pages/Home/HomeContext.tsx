import { IConversation } from '../../models/storeModels/IConveration'
import { IGlobalState } from '../../models/storeModels'
import React, { ReactNode, useState } from 'react'
import { CombinedState } from '@reduxjs/toolkit'
import { useSelector } from 'react-redux'

interface HomeContextProps {
   currentChat: string
   setCurrentChat: React.Dispatch<React.SetStateAction<string>>
   list: IConversation[]
}

const HomeContext = React.createContext<HomeContextProps | null>(null)

interface HomeProviderProps {
   children: ReactNode
}

function HomeProvider({ children }: HomeProviderProps) {
   const [currentChat, setCurrentChat] = useState('')
   const list = useSelector(
      (state: CombinedState<IGlobalState>) => state.conversation.list
   )

   return (
      <HomeContext.Provider
         value={{
            currentChat,
            setCurrentChat,
            list,
         }}
      >
         {children}
      </HomeContext.Provider>
   )
}

export { HomeContext, HomeProvider }
