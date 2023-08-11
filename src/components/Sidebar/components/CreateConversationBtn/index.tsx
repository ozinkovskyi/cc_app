import { CreateConversationBtnContainer, CreateIco } from './styles'
import { ModalTypes } from '../../../../models/storeModels/IModal'
import { openModal } from '../../../../store/slices/modalSlice'
import { useAppDispatch } from '../../../../hooks'
import { useSpring } from 'react-spring'
import React from 'react'

interface CreateConversationBtnProps {
   isHover: boolean
}
const CreateConversationBtn: React.FC<CreateConversationBtnProps> = ({
   isHover,
}) => {
   const dispatch = useAppDispatch()
   const springProps = useSpring({
      opacity: isHover ? 1 : 0,
      transform: `translateY(${isHover ? '0%' : '50%'})`,
   })
   const handleModal = () => {
      dispatch(
         openModal({
            open: true,
            type: ModalTypes.CREATE_CONVERSATION,
            modalBody: {
               title: 'Choose your interlocutor',
               children:
                  'Please enter the first and last name or nickname of the person with whom you want to communicate',
            },
         })
      )
   }

   return (
      <CreateConversationBtnContainer
         style={springProps}
         onClick={handleModal}
         hidden={!isHover}
      >
         <CreateIco />
      </CreateConversationBtnContainer>
   )
}

export default CreateConversationBtn
