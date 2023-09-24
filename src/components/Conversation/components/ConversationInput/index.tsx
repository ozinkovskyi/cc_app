import {
   addMessage,
   fetchMessages,
   getInterlocutorResponse,
} from '../../../../store/slices/messageSlice'
import {
   fetchConversations,
   selectedConversationId,
} from '../../../../store/slices/conversationSlice'
import { getIsSearchBar } from '../../../../store/slices/searchSlice'
import AnalyticsService from '../../../../services/analyticsService'
import { SendBtn, SendBtnIco } from '../ConversationContent/styles'
import { useAppDispatch, useAppSelector } from '../../../../hooks'
import { InteractionEvents } from '../../../../models/analitycs'
import React, { ChangeEvent, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { shallowEqual } from 'react-redux'
import { CustomInput } from './styles'

const ConversationInput: React.FC = () => {
   const [messageContent, setMessageContent] = useState<string>('')
   const conversationId = useAppSelector(selectedConversationId, shallowEqual)
   const isSearchBar: boolean = useAppSelector(getIsSearchBar, shallowEqual)
   const dispatch = useAppDispatch()
   const { t } = useTranslation()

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
            .then(() =>
               AnalyticsService.track(InteractionEvents.CTA_MESSAGE_CREATED, {})
            )
            .then(() => dispatch(fetchConversations()))
            .catch((error) => {
               console.error('Error occurred:', error)
            })
      }
   }

   const handleMessageChange = (event: ChangeEvent<HTMLInputElement>) => {
      setMessageContent(event.target.value)
   }

   const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter') {
         event.preventDefault()
         handleMessageSubmit()
      }
   }

   if (!conversationId) return null

   return (
      <>
         <CustomInput
            disableUnderline
            placeholder={t('conversation.placeholder')}
            value={messageContent}
            onChange={handleMessageChange}
            onKeyDown={handleKeyDown}
            isSearchBar={isSearchBar}
         />
         <SendBtn onClick={handleMessageSubmit} hidden={!messageContent}>
            <SendBtnIco />
         </SendBtn>
      </>
   )
}

export default ConversationInput
