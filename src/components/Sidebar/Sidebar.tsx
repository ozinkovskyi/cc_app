import {
   addConversation,
   fetchConversations,
   selectConversation,
} from '../../store/slices/conversationSlice'
import React, {
   ChangeEvent,
   FormEvent,
   useCallback,
   useEffect,
   useState,
} from 'react'
import { IConversation } from '../../models/storeModels/IConveration'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { IGlobalState } from '../../models/storeModels'
import SidebarHeader from './components/sidebarHeader'
import { AddBtn, SidebarContainer } from './styles'
import { Button, TextField } from '@mui/material'
import { CombinedState } from '@reduxjs/toolkit'
import LogoutBtn from './LogoutBtn'

const Sidebar: React.FC = React.memo(() => {
   const [interlocutor, setInterlocutor] = useState<string>('')
   const list = useAppSelector(
      (state: CombinedState<IGlobalState>) => state.conversation.list
   )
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

   const handleConversationSelect = useCallback(
      (conversationId: string) => {
         dispatch(selectConversation(conversationId))
      },
      [dispatch]
   )

   return (
      <SidebarContainer>
         <SidebarHeader />
         <TextField
            label="Interlocutor"
            variant="outlined"
            value={interlocutor}
            onChange={handleChange}
         />
         <AddBtn onClick={handleSubmit}>add new chat</AddBtn>
         {list.map((item: IConversation, i: number) => (
            <React.Fragment key={i}>
               <Button onClick={() => handleConversationSelect(item.id)}>
                  {item.interlocutor.name}
               </Button>
            </React.Fragment>
         ))}
         <LogoutBtn />
      </SidebarContainer>
   )
})

export default Sidebar
