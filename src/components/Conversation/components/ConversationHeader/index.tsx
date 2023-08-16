import { selectedConversationId } from '../../../../store/slices/conversationSlice'
import ConversationHeaderInfo from './components/ConversationHeaderInfo'
import ConversationBtnGroup from './components/ConversationBtnGroup'
import { ConversationHeaderContainer } from './styles'
import { useAppSelector } from '../../../../hooks'
import { shallowEqual } from 'react-redux'
import React from 'react'

const ConversationHeader = () => {
   const conversationId = useAppSelector(selectedConversationId, shallowEqual)

   if (!conversationId) return null

   return (
      <ConversationHeaderContainer>
         <ConversationHeaderInfo />
         <ConversationBtnGroup />
      </ConversationHeaderContainer>
   )
}

export default ConversationHeader
