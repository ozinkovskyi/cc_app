import { selectedConversationId } from '../../store/slices/conversationSlice'
import { removeMessage } from '../../store/slices/messageSlice'
import { IGlobalState } from '../../models/storeModels'
import { MsgContainer, MsgWrapper } from './styles'
import { useAppDispatch } from '../../hooks'
import { useSelector } from 'react-redux'
import { Button } from '@mui/material'
import React from 'react'

interface MessageProps {
   content: string
   id: number
}

const Message: React.FC<MessageProps> = ({ content, id }) => {
   const conversationId = useSelector((state: IGlobalState) =>
      selectedConversationId(state)
   )

   const dispatch = useAppDispatch()

   const handleDelete = () => {
      if (conversationId && id) {
         dispatch(removeMessage({ conversationId, messageId: id }))
      }
   }

   return (
      <MsgWrapper>
         <MsgContainer>{content}</MsgContainer>
         <Button onClick={handleDelete}>delete</Button>
      </MsgWrapper>
   )
}

export default Message
