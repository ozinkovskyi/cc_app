import {
   addMessage,
   fetchMessages,
   getInterlocutorResponse,
} from '../../../../store/slices/messageSlice'
import {
   fetchConversations,
   selectedConversationId,
} from '../../../../store/slices/conversationSlice'
import React, { ChangeEvent, useEffect, useState } from 'react'
import { IGlobalState } from '../../../../models/storeModels'
import { SendBtn } from '../ConversationContent/styles'
import { useAppDispatch } from '../../../../hooks'
import { useSelector } from 'react-redux'
import { CustomInput } from './styles'

const ConversationInput: React.FC = () => {
   const [messageContent, setMessageContent] = useState<string>('')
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
               setMessageContent('')
               return dispatch(
                  getInterlocutorResponse({
                     conversationId,
                     text: messageContent,
                  })
               )
            })
            .then(() => dispatch(fetchConversations()))
            .catch((error) => {
               console.error('Error occurred:', error)
            })
      }
   }

   const handleMessageChange = (event: ChangeEvent<HTMLInputElement>) => {
      setMessageContent(event.target.value)
   }

   if (!conversationId) return null

   return (
      <>
         <CustomInput
            disableUnderline
            placeholder="Send a message…"
            value={messageContent}
            onChange={handleMessageChange}
         />
         <SendBtn onClick={handleMessageSubmit} hidden={!messageContent}>
            Send
         </SendBtn>
      </>
   )
}

export default ConversationInput
