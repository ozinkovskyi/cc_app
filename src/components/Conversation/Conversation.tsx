import {
   addMessage,
   fetchMessages,
   getInterlocutorResponse,
   selectLoading,
   selectMessages,
} from '../../store/slices/messageSlice'
import { selectedConversationId } from '../../store/slices/conversationSlice'
import { ConversationContainer, DialogInput, SendBtn } from './styles'
import React, { ChangeEvent, useEffect, useState } from 'react'
import { IGlobalState } from '../../models/storeModels'
import { useAppDispatch } from '../../hooks'
import { ScrollContainer } from './styles' // Import the styled scroll container component
import { useSelector } from 'react-redux'
import Message from '../Message/Message'
import { Box } from '@mui/material' // Import the Box component from Material-UI

const Conversation: React.FC = () => {
   const [messageContent, setMessageContent] = useState<string>('')
   const list = useSelector((state: IGlobalState) => selectMessages(state))
   const loading = useSelector((state: IGlobalState) => selectLoading(state))
   const conversationId = useSelector((state: IGlobalState) =>
      selectedConversationId(state)
   )

   const dispatch = useAppDispatch()

   useEffect(() => {
      if (conversationId) {
         dispatch(fetchMessages(conversationId))
      }
   }, [dispatch, conversationId])

   const handleMessageSubmit = () => {
      if (messageContent && conversationId) {
         dispatch(addMessage({ conversationId, text: messageContent }))
            .then(() => {
               dispatch(
                  getInterlocutorResponse({
                     conversationId,
                     text: messageContent,
                  })
               )
            })
            .finally(() => {
               setMessageContent('')
            })
      }
   }

   const handleMessageChange = (event: ChangeEvent<HTMLInputElement>) => {
      setMessageContent(event.target.value)
   }

   return (
      <ConversationContainer>
         <ScrollContainer>
            <Box sx={{ height: '100%', overflow: 'auto' }}>
               {list.map((msg, i) => (
                  <React.Fragment key={i}>
                     <Message content={msg.text} id={msg.id} role={msg.role} />
                  </React.Fragment>
               ))}
            </Box>
         </ScrollContainer>
         <DialogInput
            placeholder="Send a message…"
            value={messageContent}
            onChange={handleMessageChange}
         />
         <SendBtn onClick={handleMessageSubmit}>Send</SendBtn>
      </ConversationContainer>
   )
}

export default Conversation
