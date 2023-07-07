import {
   addConversation,
   fetchConversations,
   selectedConversationId,
} from '../../../../store/slices/conversationSlice'
import {
   addMessage,
   fetchMessages,
   getInterlocutorResponse,
} from '../../../../store/slices/messageSlice'
import React, { ChangeEvent, FormEvent, useEffect, useState } from 'react'
import { openModal } from '../../../../store/slices/modalSlice'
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
               dispatch(
                  getInterlocutorResponse({
                     conversationId,
                     text: messageContent,
                  })
               )
            })
            .then(() => {
               dispatch(fetchConversations())
            })
            .finally(() => {
               setMessageContent('')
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
