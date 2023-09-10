import {
   getSelectedInterlocutorId,
   selectInterlocutor,
} from '../../../../../../../store/slices/conversationSlice'
import { IInterlocutorOption } from '../../../../../../../models/storeModels/IConveration'
import { useAppDispatch, useAppSelector } from '../../../../../../../hooks'
import { ConversationOptionsItemContainer } from './styles'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'
import React, { useCallback } from 'react'

interface ConversationOptionsItemProps {
   interlocutor: IInterlocutorOption
}

const ConversationOptionsItem: React.FC<ConversationOptionsItemProps> = ({
   interlocutor,
}) => {
   const { name, description, id } = interlocutor
   const dispatch = useAppDispatch()
   const currInterlocutorId = useAppSelector(
      getSelectedInterlocutorId,
      shallowEqual
   )

   const isSelectedInterlocutor = (
      id: string,
      currInterlocutorId: string
   ): boolean => id === currInterlocutorId

   const selected = isSelectedInterlocutor(id, currInterlocutorId)

   const handleInterlocutorSelect = useCallback(
      (interlocutor: IInterlocutorOption) => {
         dispatch(selectInterlocutor(interlocutor))
      },
      [dispatch]
   )

   return (
      <ConversationOptionsItemContainer
         selected={selected}
         onClick={() => handleInterlocutorSelect(interlocutor)}
      >
         <Typography variant="body1" sx={{ margin: '0 0 4px 0' }}>
            {name}
         </Typography>
         <Typography variant="body2">{description}</Typography>
      </ConversationOptionsItemContainer>
   )
}

export default ConversationOptionsItem
