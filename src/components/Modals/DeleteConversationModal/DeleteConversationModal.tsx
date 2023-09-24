import {
   DeleteConversation,
   DeleteConversationBtnWrapper,
   DeleteConversationModalContainer,
   CancelConversation,
   DeleteConversationText,
} from './styles'
import {
   fetchConversations,
   removeConversation,
   selectConversation,
   selectedConversationId,
} from '../../../store/slices/conversationSlice'
import { IConversation } from '../../../models/storeModels/IConveration'
import AnalyticsService from '../../../services/analyticsService'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import { closeModal } from '../../../store/slices/modalSlice'
import { InteractionEvents } from '../../../models/analitycs'
import { IGlobalState } from '../../../models/storeModels'
import { ModalLine } from '../common/styles'
import { Typography } from '@mui/material'

import { useTranslation } from 'react-i18next'
import { shallowEqual } from 'react-redux'

const DeleteConversationModal = () => {
   const modal = useAppSelector(
      (state: IGlobalState) => state.modal,
      shallowEqual
   )
   const conversationId = useAppSelector(selectedConversationId, shallowEqual)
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
   const { t } = useTranslation()
   const handleClose = () => {
      dispatch(closeModal())
   }

   const deleteConversationById = () => {
      dispatch(removeConversation(conversationId))
         .then(() => {
            AnalyticsService.track(
               InteractionEvents.CTA_CONVERSATION_DELETED,
               {}
            )
            dispatch(selectConversation(initConversation))
         })
         .then(() => {
            dispatch(fetchConversations())
         })

      handleClose()
   }

   return (
      <DeleteConversationModalContainer>
         <Typography variant="h2">{modal.modalBody.title}</Typography>
         <ModalLine />
         <Typography variant="body1">{modal.modalBody.children}</Typography>
         <DeleteConversationBtnWrapper>
            <CancelConversation>
               <Typography variant="button" onClick={handleClose}>
                  {t('common.cancel')}
               </Typography>
            </CancelConversation>
            <DeleteConversation>
               <DeleteConversationText
                  variant="button"
                  onClick={deleteConversationById}
               >
                  {t('common.delete')}
               </DeleteConversationText>
            </DeleteConversation>
         </DeleteConversationBtnWrapper>
      </DeleteConversationModalContainer>
   )
}

export default DeleteConversationModal
