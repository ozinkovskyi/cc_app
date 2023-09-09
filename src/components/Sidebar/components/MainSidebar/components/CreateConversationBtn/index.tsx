import {
   removeInterlocutorsOptions,
   removeSelectedInterlocutor,
} from '../../../../../../store/slices/conversationSlice'
import { ModalTypes } from '../../../../../../models/storeModels/IModal'
import { openModal } from '../../../../../../store/slices/modalSlice'
import { CreateConversationBtnContainer, CreateIco } from './styles'
import useDeviceType from '../../../../../../hooks/useDeviceType'
import { useAppDispatch } from '../../../../../../hooks'
import { useSpring } from 'react-spring'
import React from 'react'

interface CreateConversationBtnProps {
   isHover: boolean
}
const CreateConversationBtn: React.FC<CreateConversationBtnProps> = ({
   isHover,
}) => {
   const dispatch = useAppDispatch()
   const { isTouchDevice } = useDeviceType()
   const shouldDisplay = isTouchDevice || isHover
   const springProps = useSpring({
      opacity: shouldDisplay ? 1 : 0,
      transform: `translateY(${shouldDisplay ? '0%' : '50%'})`,
   })
   const initInterlocutor = { name: '', description: '' }

   const handleModal = () => {
      dispatch(removeSelectedInterlocutor(initInterlocutor))
      dispatch(removeInterlocutorsOptions([]))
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
         hidden={!shouldDisplay}
      >
         <CreateIco />
      </CreateConversationBtnContainer>
   )
}

export default CreateConversationBtn
