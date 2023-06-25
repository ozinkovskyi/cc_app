import { IListItem } from '../../models/storeModels/IConveration'
import { setNewChat } from '../../store/slices/conversationSlice'
import { IGlobalState } from '../../models/storeModels'
import { useDispatch, useSelector } from 'react-redux'
import { AddBtn, SidebarContainer } from './styles'
import { CombinedState } from '@reduxjs/toolkit'
import { Button } from '@mui/material'
import React from 'react'

const Sidebar: React.FC = () => {
   const list = useSelector(
      (state: CombinedState<IGlobalState>) => state.conversation.list
   )
   const dispatch = useDispatch()
   const handleAddChat = () => {
      const chatName = prompt('Enter the name of the new chat-mates:')
      if (chatName) {
         dispatch(setNewChat(chatName))
      }
   }

   return (
      <SidebarContainer>
         <AddBtn onClick={handleAddChat}>add new chat</AddBtn>
         {list.map((item: IListItem, i: number) => (
            <React.Fragment key={i}>
               <Button>{item.interlocutor}</Button>
            </React.Fragment>
         ))}
      </SidebarContainer>
   )
}

export default Sidebar
