import {
   AvatarImg,
   ConversationListItemContainer,
   ConversationListItemContent,
   FirstRowContent,
   SecondRowContent,
} from './styles'
import {
   moveBackToList,
   selectConversation,
   selectedConversation,
} from '../../../../../../store/slices/conversationSlice'
import { IConversation } from '../../../../../../models/storeModels/IConveration'
import { useAppDispatch, useAppSelector } from '../../../../../../hooks'
import { formattedDate, truncateStr } from '../../../../../../utils'
import { IGlobalState } from '../../../../../../models/storeModels'
import { CombinedState } from '@reduxjs/toolkit'
import { Typography } from '@mui/material'
import React, { useCallback } from 'react'

const ConversationListItem: React.FC<IConversation> = (conversation) => {
   const {
      id,
      interlocutor: { name, img },
      latestMessage: { text: message = '', createdAt },
   } = conversation
   const dispatch = useAppDispatch()
   const currConversation: IConversation = useAppSelector(
      (state: CombinedState<IGlobalState>) => selectedConversation(state)
   )

   const handleConversationSelect = useCallback(
      (conversation: IConversation) => {
         dispatch(selectConversation(conversation))
         dispatch(moveBackToList(false))
      },
      [dispatch]
   )
   const isSelectedConversation = (
      conversationId: string,
      selectedId: string
   ): boolean => conversationId === selectedId

   return (
      <ConversationListItemContainer
         onClick={() => handleConversationSelect(conversation)}
         isSelected={isSelectedConversation(id, currConversation.id)}
      >
         <AvatarImg src={img} />
         <ConversationListItemContent>
            <FirstRowContent>
               <Typography variant="h4">{name}</Typography>
               <Typography variant="subtitle1">
                  {formattedDate(createdAt)}
               </Typography>
            </FirstRowContent>
            <SecondRowContent variant="body2">
               {truncateStr(message, 70)}
            </SecondRowContent>
         </ConversationListItemContent>
      </ConversationListItemContainer>
   )
}

export default ConversationListItem
