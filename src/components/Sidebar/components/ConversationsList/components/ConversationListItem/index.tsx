import {
   moveBackToList,
   selectConversation,
   setPrevConversationId,
   selectedConversation,
   getPrevConversationId,
} from '../../../../../../store/slices/conversationSlice'
import {
   AvatarImg,
   ConversationListItemContainer,
   ConversationListItemContent,
   FirstRowContent,
   SecondRowContent,
} from './styles'
import {
   selectInterlocutorLoading,
   selectLoading,
} from '../../../../../../store/slices/messageSlice'
import { IConversation } from '../../../../../../models/storeModels/IConveration'
import { useAppDispatch, useAppSelector } from '../../../../../../hooks'
import { formattedDate, truncateStr } from '../../../../../../utils'
import TypingIndicator from '../../../../../common/TypingIndicator'
import { IGlobalState } from '../../../../../../models/storeModels'
import { CombinedState } from '@reduxjs/toolkit'
import { Typography } from '@mui/material'
import React, { useCallback } from 'react'

const ConversationsListItem: React.FC<IConversation> = (conversation) => {
   const {
      id,
      interlocutor: { name, img },
      latestMessage: { text, createdAt },
   } = conversation || {}
   const message: string = text ? truncateStr(text, 70) : ''
   const date: string = createdAt ? formattedDate(createdAt) : ''
   const dispatch = useAppDispatch()
   const currConversation: IConversation = useAppSelector(
      (state: CombinedState<IGlobalState>) => selectedConversation(state)
   )
   const isSelectedConversation = (
      conversationId: string,
      selectedId: string
   ): boolean => conversationId === selectedId
   const loading = useAppSelector((state: IGlobalState) =>
      selectInterlocutorLoading(state)
   )
   const selected = isSelectedConversation(id, currConversation.id)

   const handleConversationSelect = useCallback(
      (conversation: IConversation) => {
         dispatch(setPrevConversationId(currConversation.id))
         dispatch(selectConversation(conversation))
         dispatch(moveBackToList(false))
      },
      [dispatch]
   )

   return (
      <ConversationListItemContainer
         onClick={() => handleConversationSelect(conversation)}
         selected={selected}
      >
         <AvatarImg src={img} />
         <ConversationListItemContent>
            <FirstRowContent>
               <Typography variant="h4">{name}</Typography>
               <Typography variant="subtitle1">{date}</Typography>
            </FirstRowContent>
            <SecondRowContent variant="body2">
               {loading && selected ? (
                  <TypingIndicator type="variant2" />
               ) : (
                  message
               )}
            </SecondRowContent>
         </ConversationListItemContent>
      </ConversationListItemContainer>
   )
}

export default ConversationsListItem
