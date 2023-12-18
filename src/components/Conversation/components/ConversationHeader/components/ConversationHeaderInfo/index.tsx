import {
   moveBackToList,
   selectedConversation,
} from '../../../../../../store/slices/conversationSlice'
import { IConversation } from '../../../../../../models/storeModels/IConveration'
import { useAppDispatch, useAppSelector } from '../../../../../../hooks'
import { ConversationAvatar, HeaderInfoWrapper } from './styles'
import { stringAvatar } from '../../../../../../utils'
import { ArrowWrapper, BackArrow } from '../../styles'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'
import React from 'react'

const ConversationHeaderInfo = () => {
   const dispatch = useAppDispatch()
   const currConversation: IConversation = useAppSelector(
      selectedConversation,
      shallowEqual
   )
   const {
      interlocutor: { name = '', img },
   } = currConversation || {}

   const handleBack = () => {
      dispatch(moveBackToList(true))
   }

   return (
      <HeaderInfoWrapper>
         <ArrowWrapper onClick={handleBack}>
            <BackArrow />
         </ArrowWrapper>
         <ConversationAvatar src={''} {...stringAvatar(name)} />
         <Typography variant="h3">{name}</Typography>
      </HeaderInfoWrapper>
   )
}

export default ConversationHeaderInfo
