import { CreateConversationBtnContainer, CreateIco } from './styles'
import { ModalTypes } from '../../../../models/storeModels/IModal'
import { openModal } from '../../../../store/slices/modalSlice'
import { useAppDispatch } from '../../../../hooks'
import React from 'react'

interface CreateConversationBtnProps {
   isHover: boolean
}
const CreateConversationBtn: React.FC<CreateConversationBtnProps> = ({
   isHover,
}) => {
   const dispatch = useAppDispatch()

   const handleModal = () => {
      dispatch(
         openModal({
            open: true,
            type: ModalTypes.CREATE_CONVERSATION,
            modalBody: {
               title: 'Choose your interlocutor',
               children: null,
            },
         })
      )
   }

   return (
      <CreateConversationBtnContainer onClick={handleModal} hidden={!isHover}>
         <CreateIco />
      </CreateConversationBtnContainer>
   )
}

export default CreateConversationBtn
