import { CreateConversationBtnContainer, CreateIco } from './styles'
import { openModal } from '../../../../store/slices/modalSlice'
import { useAppDispatch } from '../../../../hooks'
import React from 'react'

const CreateConversationBtn = () => {
   const dispatch = useAppDispatch()

   const handleModal = () => {
      dispatch(
         openModal({
            open: true,
            type: 'CREATE_CONVERSATION',
            modalBody: {
               title: 'CREATE_CONVERSATION',
               children: null,
            },
         })
      )
   }

   return (
      <CreateConversationBtnContainer onClick={handleModal}>
         <CreateIco />
      </CreateConversationBtnContainer>
   )
}

export default CreateConversationBtn
