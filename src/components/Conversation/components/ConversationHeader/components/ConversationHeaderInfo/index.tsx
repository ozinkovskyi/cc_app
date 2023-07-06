import { ConversationAvatar, HeaderInfoWrapper } from './styles'
import { Typography } from '@mui/material'
import React from 'react'

const ConversationHeaderInfo = () => {
   return (
      <HeaderInfoWrapper>
         <ConversationAvatar />
         <Typography variant="h4">Louis Armstrong</Typography>
      </HeaderInfoWrapper>
   )
}

export default ConversationHeaderInfo
