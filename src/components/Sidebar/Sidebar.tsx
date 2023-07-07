import {
   addConversation,
   fetchConversations,
   getBackToList,
} from '../../store/slices/conversationSlice'
import React, {
   ChangeEvent,
   FormEvent,
   useCallback,
   useEffect,
   useState,
} from 'react'
import CreateConversationBtn from './components/CreateConversationBtn'
import { TextField, Theme, useMediaQuery } from '@mui/material'
import ConversationList from './components/ConversationList'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { IGlobalState } from '../../models/storeModels'
import SidebarHeader from './components/SidebarHeader'
import { AddBtn, SidebarContainer } from './styles'
import { CombinedState } from '@reduxjs/toolkit'
import { device } from '../../theme'
import LogoutBtn from './LogoutBtn'

const Sidebar: React.FC = React.memo(() => {
   const [interlocutor, setInterlocutor] = useState<string>('')
   const backToList: boolean = useAppSelector(
      (state: CombinedState<IGlobalState>) => getBackToList(state)
   )
   const isSmallScreen = useMediaQuery(() => device.sm.max)
   const hidden = !backToList && isSmallScreen
   const dispatch = useAppDispatch()

   const memoizedFetchConversations = useCallback(() => {
      dispatch(fetchConversations())
   }, [])

   useEffect(() => {
      memoizedFetchConversations()
   }, [])
   const handleSubmit = (e: FormEvent) => {
      e.preventDefault()
      if (interlocutor) {
         dispatch(addConversation(interlocutor)).then(() => setInterlocutor(''))
      }
   }

   const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      setInterlocutor(e.target.value)
   }

   return (
      <SidebarContainer hidden={hidden}>
         <SidebarHeader />
         {/*<TextField*/}
         {/*   label="Interlocutor"*/}
         {/*   variant="outlined"*/}
         {/*   value={interlocutor}*/}
         {/*   onChange={handleChange}*/}
         {/*/>*/}
         {/*<AddBtn onClick={handleSubmit}>add new chat</AddBtn>*/}
         <ConversationList />
         <CreateConversationBtn />
         {/*<LogoutBtn />*/}
      </SidebarContainer>
   )
})

export default Sidebar
