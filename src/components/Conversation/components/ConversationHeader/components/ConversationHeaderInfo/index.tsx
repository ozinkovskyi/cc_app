import { selectedConversation } from '../../../../../../store/slices/conversationSlice'
import { IConversation } from '../../../../../../models/storeModels/IConveration'
import { IGlobalState } from '../../../../../../models/storeModels'
import { ConversationAvatar, HeaderInfoWrapper } from './styles'
import { useAppSelector } from '../../../../../../hooks'
import { CombinedState } from '@reduxjs/toolkit'
import { Typography } from '@mui/material'
import React from 'react'

const ConversationHeaderInfo = () => {
   const currConversation: IConversation = useAppSelector(
      (state: CombinedState<IGlobalState>) => selectedConversation(state)
   )
   const {
      interlocutor: { name },
   } = currConversation || {}
   return (
      <HeaderInfoWrapper>
         <ConversationAvatar />
         <Typography variant="h4">{name}</Typography>
      </HeaderInfoWrapper>
   )
}

export default ConversationHeaderInfo
