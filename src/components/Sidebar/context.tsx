import { IConversation } from '../../models/storeModels/IConveration'
import React, { ChangeEvent, createContext, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { logoutUser } from '../../store/slices/userSlice'
import { IGlobalState } from '../../models/storeModels'
import { CombinedState } from '@reduxjs/toolkit'

interface ISidebarContext {
   searchText: string
   handleConversationSearch: (e: ChangeEvent<HTMLInputElement>) => void
   handleLogout: () => Promise<void>
   filteredList: IConversation[]
}

interface SidebarProviderProps {
   children: React.ReactNode
}
const SidebarContext = createContext<ISidebarContext>({
   searchText: '',
   handleConversationSearch: () => null,
   handleLogout: async () => undefined,
   filteredList: [],
})

const SidebarProvider: React.FC<SidebarProviderProps> = ({ children }) => {
   const [searchText, setSearchText] = useState<string>('')
   const list = useAppSelector(
      (state: CombinedState<IGlobalState>) => state.conversation.list
   )
   const dispatch = useAppDispatch()

   const handleLogout = async () => {
      try {
         await dispatch(logoutUser()).unwrap()
         window.location.reload()
      } catch (e) {
         console.error(e)
      }
   }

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
         value={{
            searchText,
            handleConversationSearch,
            filteredList,
            handleLogout,
         }}
      >
         {children}
      </SidebarContext.Provider>
   )
}

export { SidebarProvider, SidebarContext }
