import {
   addConversation,
   fetchConversations,
} from '../../store/slices/conversationSlice'
import React, { ChangeEvent, FormEvent, useEffect, useState } from 'react'
import ConversationList from './components/ConversationList'
import SidebarHeader from './components/SidebarHeader'
import { AddBtn, SidebarContainer } from './styles'
import { useAppDispatch } from '../../hooks'
import { TextField } from '@mui/material'
import LogoutBtn from './LogoutBtn'

const Sidebar: React.FC = React.memo(() => {
   const [interlocutor, setInterlocutor] = useState<string>('')
   const dispatch = useAppDispatch()

   useEffect(() => {
      dispatch(fetchConversations())
   }, [dispatch])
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
      <SidebarContainer>
         <SidebarHeader />
         {/*<TextField*/}
         {/*   label="Interlocutor"*/}
         {/*   variant="outlined"*/}
         {/*   value={interlocutor}*/}
         {/*   onChange={handleChange}*/}
         {/*/>*/}
         {/*<AddBtn onClick={handleSubmit}>add new chat</AddBtn>*/}
         <ConversationList />
         {/*<LogoutBtn />*/}
      </SidebarContainer>
   )
})

export default Sidebar
