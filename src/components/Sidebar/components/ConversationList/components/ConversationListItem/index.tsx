import {
   AvatarImg,
   ConversationListItemContainer,
   ConversationListItemContent,
   FirstRowContent,
   SecondRowContent,
} from './styles'
import {
   selectConversation,
   selectedConversationId,
} from '../../../../../../store/slices/conversationSlice'
import { useAppDispatch, useAppSelector } from '../../../../../../hooks'
import { IGlobalState } from '../../../../../../models/storeModels'
import { truncateStr } from '../../../../../../utils'
import { CombinedState } from '@reduxjs/toolkit'
import { Typography } from '@mui/material'
import React, { useCallback } from 'react'

interface ConversationListItemProps {
   src: string
   name: string
   content: string
   conversationId: string
}

const ConversationListItem: React.FC<ConversationListItemProps> = ({
   src,
   name,
   content,
   conversationId,
}) => {
   const dispatch = useAppDispatch()
   const selectedId: string = useAppSelector(
      (state: CombinedState<IGlobalState>) => selectedConversationId(state)
   )
   const handleConversationSelect = useCallback(
      (conversationId: string) => {
         dispatch(selectConversation(conversationId))
      },
      [dispatch]
   )
   const isSelectedConversation = (
      conversationId: string,
      selectedId: string
   ): boolean => conversationId === selectedId

   const message =
      'I was born on August 4, 1901 in the city of New Orleans. Since childhood, I have always been...'

   return (
      <ConversationListItemContainer
         onClick={() => handleConversationSelect(conversationId)}
         isSelected={isSelectedConversation(conversationId, selectedId)}
      >
         <AvatarImg src={src} />
         <ConversationListItemContent>
            <FirstRowContent>
               <Typography variant="h4">{name || 'Louis Armstrong'}</Typography>
               <Typography variant="subtitle1">18:40</Typography>
            </FirstRowContent>
            <SecondRowContent variant="body2">
               {truncateStr(message, 70)}
            </SecondRowContent>
         </ConversationListItemContent>
      </ConversationListItemContainer>
   )
}

export default ConversationListItem
