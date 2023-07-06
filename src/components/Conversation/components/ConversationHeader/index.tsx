import {
   ConversationAvatar,
   ConversationBtnGroup,
   ConversationHeaderContainer,
   InterlocutorWrapper,
   MoreIco,
   SearchIco,
} from './styles'
import { IconButton, Typography } from '@mui/material'
import React from 'react'

const ConversationHeader = () => {
   return (
      <ConversationHeaderContainer>
         <InterlocutorWrapper>
            <ConversationAvatar />
            <Typography variant="h4">Louis Armstrong</Typography>
         </InterlocutorWrapper>
         <ConversationBtnGroup>
            <IconButton>
               <SearchIco />
            </IconButton>
            <IconButton>
               <MoreIco />
            </IconButton>
         </ConversationBtnGroup>
      </ConversationHeaderContainer>
   )
}

export default ConversationHeader
