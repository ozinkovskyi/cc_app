import { ConversationBtnGroupContainer, SearchIco } from './styles'
import { IconButton } from '@mui/material'
import MoreMenu from './MoreMenu'
import React from 'react'

const ConversationBtnGroup = () => {
   return (
      <ConversationBtnGroupContainer>
         <IconButton>
            <SearchIco />
         </IconButton>
         <MoreMenu />
      </ConversationBtnGroupContainer>
   )
}

export default ConversationBtnGroup
