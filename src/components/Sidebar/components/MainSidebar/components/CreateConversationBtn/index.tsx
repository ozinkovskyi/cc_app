import {
   removeInterlocutorsOptions,
   removeSelectedInterlocutor,
} from '../../../../../../store/slices/conversationSlice'
import { ModalTypes } from '../../../../../../models/storeModels/IModal'
import { openModal } from '../../../../../../store/slices/modalSlice'
import { CreateConversationBtnContainer, CreateIco } from './styles'
import useDeviceType from '../../../../../../hooks/useDeviceType'
import { useAppDispatch } from '../../../../../../hooks'
import { useTranslation } from 'react-i18next'
import { useSpring } from 'react-spring'
import React from 'react'

interface CreateConversationBtnProps {
   isHover: boolean
}
const CreateConversationBtn: React.FC<CreateConversationBtnProps> = ({
   isHover,
}) => {
   const { t } = useTranslation()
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
               title: t('modals.create_interlocutor.title'),
               children: t('modals.create_interlocutor.subtitle'),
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
