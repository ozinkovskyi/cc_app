import {
   AvatarImg,
   ConversationListItemContainer,
   ConversationListItemContent,
   FirstRowContent,
   SecondRowContent,
} from './styles'
import { selectConversation } from '../../../../../../store/slices/conversationSlice'
import { useAppDispatch } from '../../../../../../hooks'
import { truncateStr } from '../../../../../../utils'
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

   const handleConversationSelect = useCallback(
      (conversationId: string) => {
         dispatch(selectConversation(conversationId))
      },
      [dispatch]
   )

   const message =
      'I was born on August 4, 1901 in the city of New Orleans. Since childhood, I have always been...'

   return (
      <ConversationListItemContainer
         onClick={() => handleConversationSelect(conversationId)}
      >
         <AvatarImg src={src} />
         <ConversationListItemContent>
            <FirstRowContent>
               <Typography variant="h4">{name || 'Louis Armstrong'}</Typography>
               <Typography variant="body2">18:40</Typography>
            </FirstRowContent>
            <SecondRowContent variant="body1">
               {truncateStr(message, 70)}
            </SecondRowContent>
         </ConversationListItemContent>
      </ConversationListItemContainer>
   )
}

export default ConversationListItem
