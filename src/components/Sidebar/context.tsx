import { IConversation } from '../../models/storeModels/IConveration'
import React, { ChangeEvent, createContext, useState } from 'react'
import { IGlobalState } from '../../models/storeModels'
import { CombinedState } from '@reduxjs/toolkit'
import { useAppSelector } from '../../hooks'

interface ISidebarContext {
   searchText: string
   handleConversationSearch: (e: ChangeEvent<HTMLInputElement>) => void
   filteredList: IConversation[]
}

interface SidebarProviderProps {
   children: React.ReactNode
}
const SidebarContext = createContext<ISidebarContext>({
   searchText: '',
   handleConversationSearch: () => null,
   filteredList: [],
})

const SidebarProvider: React.FC<SidebarProviderProps> = ({ children }) => {
   const [searchText, setSearchText] = useState<string>('')

   const list = useAppSelector(
      (state: CombinedState<IGlobalState>) => state.conversation.list
   )

   const handleConversationSearch = (e: ChangeEvent<HTMLInputElement>) => {
      setSearchText(e.target.value)
   }

   const filteredList = list.filter((conversation: IConversation) =>
      conversation.interlocutor.name
         .toLowerCase()
         .includes(searchText.toLowerCase())
   )

   return (
      <SidebarContext.Provider
         value={{ searchText, handleConversationSearch, filteredList }}
      >
         {children}
      </SidebarContext.Provider>
   )
}

export { SidebarProvider, SidebarContext }
