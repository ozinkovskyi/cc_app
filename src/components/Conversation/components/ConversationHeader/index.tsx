import ConversationHeaderInfo from './components/ConversationHeaderInfo'
import ConversationBtnGroup from './components/ConversationBtnGroup'
import { ConversationHeaderContainer } from './styles'
import React from 'react'

const ConversationHeader = () => {
   return (
      <ConversationHeaderContainer>
         <ConversationHeaderInfo />
         <ConversationBtnGroup />
      </ConversationHeaderContainer>
   )
}

export default ConversationHeader
