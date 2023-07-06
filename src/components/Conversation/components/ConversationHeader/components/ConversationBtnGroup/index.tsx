import { ConversationBtnGroupContainer, MoreIco, SearchIco } from './styles'
import { IconButton } from '@mui/material'
import React from 'react'

const ConversationBtnGroup = () => {
   return (
      <ConversationBtnGroupContainer>
         <IconButton>
            <SearchIco />
         </IconButton>
         <IconButton>
            <MoreIco />
         </IconButton>
      </ConversationBtnGroupContainer>
   )
}

export default ConversationBtnGroup
