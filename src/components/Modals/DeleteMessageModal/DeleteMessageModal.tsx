import {
   CancelMessageBtn,
   DeleteMessageBtn,
   DeleteMessageBtnWrapper,
   DeleteMessageModalContainer,
   DeleteMessageText,
} from './styles'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import { closeModal } from '../../../store/slices/modalSlice'
import { IGlobalState } from '../../../models/storeModels'
import { ModalLine } from '../common/styles'
import { Typography } from '@mui/material'
import React from 'react'

const DeleteMessageModal = () => {
   const modal = useAppSelector((state: IGlobalState) => state.modal)
   const dispatch = useAppDispatch()

   const handleClose = () => {
      dispatch(closeModal())
   }

   const handleClick = () => {
      if (modal.onClick) {
         modal.onClick()
      }
      handleClose()
   }

   return (
      <DeleteMessageModalContainer>
         <Typography variant="h2">{modal.modalBody.title}</Typography>
         <ModalLine />
         <Typography variant="body2">{modal.modalBody.children}</Typography>
         <DeleteMessageBtnWrapper>
            <CancelMessageBtn>
               <Typography variant="button" onClick={handleClose}>
                  CANCEL
               </Typography>
            </CancelMessageBtn>
            <DeleteMessageBtn onClick={handleClick}>
               <DeleteMessageText variant="button">DELETE</DeleteMessageText>
            </DeleteMessageBtn>
         </DeleteMessageBtnWrapper>
      </DeleteMessageModalContainer>
   )
}

export default DeleteMessageModal
