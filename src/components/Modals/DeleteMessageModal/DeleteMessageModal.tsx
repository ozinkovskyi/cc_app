import {
   CloseBtn,
   CloseIco,
   DeleteMessageBtn,
   DeleteMessageBtnWrapper,
   DeleteMessageModalContainer,
} from './styles'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import { closeModal } from '../../../store/slices/modalSlice'
import { IGlobalState } from '../../../models/storeModels'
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
         <CloseBtn onClick={handleClose}>
            <CloseIco />
         </CloseBtn>
         <Typography variant="h4">{modal.modalBody.title}</Typography>
         <DeleteMessageBtnWrapper>
            <DeleteMessageBtn onClick={handleClick}>
               <Typography variant="button">Yes</Typography>
            </DeleteMessageBtn>
            <DeleteMessageBtn>
               <Typography variant="button" onClick={handleClose}>
                  Cancel
               </Typography>
            </DeleteMessageBtn>
         </DeleteMessageBtnWrapper>
      </DeleteMessageModalContainer>
   )
}

export default DeleteMessageModal
