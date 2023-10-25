import {
   CancelMessageBtn,
   DeleteMessageBtn,
   DeleteMessageBtnWrapper,
   DeleteMessageModalContainer,
   DeleteMessageText,
} from './styles'
import AnalyticsService from '../../../services/analyticsService'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import { closeModal } from '../../../store/slices/modalSlice'
import { InteractionEvents } from '../../../models/analitycs'
import { IGlobalState } from '../../../models/storeModels'
import { useTranslation } from 'react-i18next'
import { ModalLine } from '../common/styles'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'
import React from 'react'

const DeleteAccountModal = () => {
   const modal = useAppSelector(
      (state: IGlobalState) => state.modal,
      shallowEqual
   )
   const dispatch = useAppDispatch()
   const { t } = useTranslation()

   const handleClose = () => {
      dispatch(closeModal())
   }

   const handleClick = () => {
      if (modal.onClick) {
         AnalyticsService.track(InteractionEvents.CTA_MESSAGE_DELETED, {})
         modal.onClick()
      }
      handleClose()
   }

   return (
      <DeleteMessageModalContainer>
         <Typography variant="h2">{modal.modalBody.title}</Typography>
         <ModalLine />
         <Typography variant="body1">{modal.modalBody.children}</Typography>
         <DeleteMessageBtnWrapper>
            <CancelMessageBtn>
               <Typography variant="button" onClick={handleClose}>
                  {t('common.cancel')}
               </Typography>
            </CancelMessageBtn>
            <DeleteMessageBtn onClick={handleClick}>
               <DeleteMessageText variant="button">
                  {t('common.delete')}
               </DeleteMessageText>
            </DeleteMessageBtn>
         </DeleteMessageBtnWrapper>
      </DeleteMessageModalContainer>
   )
}

export default DeleteAccountModal
