import { ConversationBtnGroupContainer } from './styles'
import ConversationSearch from './ConversationSearch'
import MoreMenu from './MoreMenu'
import React from 'react'

const ConversationBtnGroup = () => {
   return (
      <ConversationBtnGroupContainer>
         <ConversationSearch />
         <MoreMenu />
      </ConversationBtnGroupContainer>
   )
}

export default ConversationBtnGroup
