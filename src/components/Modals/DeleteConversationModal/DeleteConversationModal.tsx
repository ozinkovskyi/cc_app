import {
   fetchConversations,
   removeConversation,
   selectConversation,
   selectedConversation,
   selectedConversationId,
} from '../../../store/slices/conversationSlice'
import {
   DeleteConversation,
   DeleteConversationBtnWrapper,
   DeleteConversationModalContainer,
   CloseBtn,
   CloseIco,
} from './styles'
import { IConversation } from '../../../models/storeModels/IConveration'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import { closeModal } from '../../../store/slices/modalSlice'
import { IGlobalState } from '../../../models/storeModels'
import { Typography } from '@mui/material'
import React from 'react'

const DeleteConversationModal = () => {
   const modal = useAppSelector((state: IGlobalState) => state.modal)
   const conversationId = useAppSelector((state: IGlobalState) =>
      selectedConversationId(state)
   )
   const initConversation: IConversation = {
      id: '',
      user_id: '',
      interlocutor: { name: '', img: '' },
      createdAt: '',
      updatedAt: '',
      latestMessage: {
         id: '',
         text: '',
         createdAt: '',
         updatedAt: '',
         role: 'system',
      },
   }
   const dispatch = useAppDispatch()

   const handleClose = () => {
      dispatch(closeModal())
   }

   const deleteConversationById = () => {
      dispatch(removeConversation(conversationId))
         .then(() => {
            dispatch(selectConversation(initConversation))
         })
         .then(() => {
            dispatch(fetchConversations())
         })

      handleClose()
   }

   return (
      <DeleteConversationModalContainer>
         <CloseBtn onClick={handleClose}>
            <CloseIco />
         </CloseBtn>
         <Typography variant="h3">{modal.modalBody.title}</Typography>
         <DeleteConversationBtnWrapper>
            <DeleteConversation>
               <Typography variant="button" onClick={deleteConversationById}>
                  Yes
               </Typography>
            </DeleteConversation>
            <DeleteConversation>
               <Typography variant="button" onClick={handleClose}>
                  Cancel
               </Typography>
            </DeleteConversation>
         </DeleteConversationBtnWrapper>
      </DeleteConversationModalContainer>
   )
}

export default DeleteConversationModal
