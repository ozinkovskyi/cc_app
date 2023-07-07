import { selectedConversationId } from '../../../../store/slices/conversationSlice'
import ConversationHeaderInfo from './components/ConversationHeaderInfo'
import ConversationBtnGroup from './components/ConversationBtnGroup'
import { IGlobalState } from '../../../../models/storeModels'
import { ConversationHeaderContainer } from './styles'
import { useSelector } from 'react-redux'
import React from 'react'

const ConversationHeader = () => {
   const conversationId = useSelector((state: IGlobalState) =>
      selectedConversationId(state)
   )

   if (!conversationId) return null

   return (
      <ConversationHeaderContainer>
         <ConversationHeaderInfo />
         <ConversationBtnGroup />
      </ConversationHeaderContainer>
   )
}

export default ConversationHeader
