import { ModalTypes } from '../../models/storeModels/IModal'
import { Box, CircularProgress, Modal } from '@mui/material'
import { closeModal } from '../../store/slices/modalSlice'
import { IGlobalState } from '../../models/storeModels'
import { useDispatch, useSelector } from 'react-redux'
import React, { FC, lazy, Suspense } from 'react'

const MODALS: Record<ModalTypes, FC> = {
   LOGIN: lazy(() => import('./LoginModal')),
   SIGNUP: lazy(() => import('./SignUpModal')),
   CREATE_CONVERSATION: lazy(() => import('./ConversationModal')),
}

const GlobalModal: FC = () => {
   const dispatch = useDispatch()
   const modal = useSelector((state: IGlobalState) => state.modal)
   const handleClose = () => {
      dispatch(closeModal())
   }

   const renderModal = () => {
      const ModalComponent = MODALS[modal.type as ModalTypes]
      return ModalComponent ? <ModalComponent /> : null
   }

   return (
      <Modal
         open={modal.open}
         onClose={handleClose}
         aria-labelledby="modal-modal-title"
         aria-describedby="modal-modal-description"
      >
         <Suspense
            fallback={
               <Box>
                  <CircularProgress />
               </Box>
            }
         >
            {renderModal()}
         </Suspense>
      </Modal>
   )
}

export default GlobalModal
