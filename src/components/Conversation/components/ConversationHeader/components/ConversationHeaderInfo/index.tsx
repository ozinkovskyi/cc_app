import {
   moveBackToList,
   selectedConversation,
} from '../../../../../../store/slices/conversationSlice'
import { IConversation } from '../../../../../../models/storeModels/IConveration'
import { useAppDispatch, useAppSelector } from '../../../../../../hooks'
import { IGlobalState } from '../../../../../../models/storeModels'
import { ConversationAvatar, HeaderInfoWrapper } from './styles'
import { ArrowWrapper, BackArrow } from '../../styles'
import { CombinedState } from '@reduxjs/toolkit'
import { Typography } from '@mui/material'
import React from 'react'

const ConversationHeaderInfo = () => {
   const currConversation: IConversation = useAppSelector(
      (state: CombinedState<IGlobalState>) => selectedConversation(state)
   )
   const {
      interlocutor: { name, img },
   } = currConversation || {}

   const dispatch = useAppDispatch()

   const handleBack = () => {
      dispatch(moveBackToList(true))
   }

   return (
      <HeaderInfoWrapper>
         <ArrowWrapper onClick={handleBack}>
            <BackArrow />
         </ArrowWrapper>
         <ConversationAvatar src={img} />
         <Typography variant="h4">{name}</Typography>
      </HeaderInfoWrapper>
   )
}

export default ConversationHeaderInfo
