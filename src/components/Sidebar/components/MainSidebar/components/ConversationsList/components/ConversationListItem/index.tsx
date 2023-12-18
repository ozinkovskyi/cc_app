import {
   AvatarImg,
   ConversationListItemContainer,
   ConversationListItemContent,
   ConversationMenuContainer,
   FirstRowContent,
   SecondRowContent,
} from './styles'
import {
   moveBackToList,
   selectConversation,
   setPrevConversationId,
   selectedConversation,
} from '../../../../../../../../store/slices/conversationSlice'
import MoreMenuItem from '../../../../../../../Conversation/components/ConversationHeader/components/ConversationBtnGroup/MoreMenu/MoreMenuItem'
import { DeleteIco } from '../../../../../../../Conversation/components/ConversationHeader/components/ConversationBtnGroup/MoreMenu/styles'
import { selectInterlocutorLoading } from '../../../../../../../../store/slices/messageSlice'
import { IConversation } from '../../../../../../../../models/storeModels/IConveration'
import AnalyticsService from '../../../../../../../../services/analyticsService'
import { ModalTypes } from '../../../../../../../../models/storeModels/IModal'
import { useAppDispatch, useAppSelector } from '../../../../../../../../hooks'
import { InteractionEvents } from '../../../../../../../../models/analitycs'
import { openModal } from '../../../../../../../../store/slices/modalSlice'
import { formattedDate, stringAvatar } from '../../../../../../../../utils'
import TypingIndicator from '../../../../../../../common/TypingIndicator'
import React, { ReactElement, useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'

interface IMenuItem {
   icon: ReactElement
   text: string
   onClick: () => void
}

const ConversationsListItem: React.FC<IConversation> = (conversation) => {
   const [menuOpen, setMenuOpen] = useState(false)
   const [menuPosition, setMenuPosition] = useState<
      | {
           left: number
           top: number
        }
      | undefined
   >()

   const {
      id,
      interlocutor: { name },
      latestMessage: { text, createdAt },
   } = conversation || {}
   const date: string = createdAt ? formattedDate(createdAt) : ''

   const dispatch = useAppDispatch()
   const currConversation: IConversation = useAppSelector(
      selectedConversation,
      shallowEqual
   )
   const isSelectedConversation = (
      conversationId: string,
      selectedId: string
   ): boolean => conversationId === selectedId
   const loading = useAppSelector(selectInterlocutorLoading, shallowEqual)
   const selected = isSelectedConversation(id, currConversation.id)
   const { t } = useTranslation()

   const handleConversationSelect = useCallback(
      (conversation: IConversation) => {
         dispatch(setPrevConversationId(currConversation.id))
         dispatch(selectConversation(conversation))
         dispatch(moveBackToList(false))
      },
      [dispatch]
   )

   const handleContextMenu = (event: React.MouseEvent<HTMLDivElement>) => {
      event.preventDefault()
      const { clientX, clientY } = event
      setMenuPosition({ left: clientX, top: clientY })
      setMenuOpen(true)
      AnalyticsService.track(InteractionEvents.CONVERSATION_MENU_CLICKED, {})
   }

   const handleCloseMenu = () => {
      setMenuOpen(false)
   }

   const handleDeleteModal = () => {
      dispatch(
         openModal({
            open: true,
            type: ModalTypes.DELETE_CONVERSATION,
            modalBody: {
               title: t('modals.delete_conversation.title'),
               children: t('modals.delete_conversation.subtitle'),
            },
         })
      )
      handleCloseMenu()
   }

   const menuSchema: IMenuItem[] = [
      {
         icon: <DeleteIco />,
         text: t('context_menu.delete_chat'),
         onClick: handleDeleteModal,
      },
   ]

   return (
      <ConversationListItemContainer
         onClick={() => handleConversationSelect(conversation)}
         onContextMenu={handleContextMenu}
         selected={selected}
      >
         <AvatarImg src={''} {...stringAvatar(name)} />
         <ConversationListItemContent>
            <FirstRowContent>
               <Typography variant="h3">{name}</Typography>
               <Typography variant="body2">{date}</Typography>
            </FirstRowContent>
            <SecondRowContent variant="body2">
               {loading && selected ? (
                  <TypingIndicator type="variant2" />
               ) : (
                  text
               )}
            </SecondRowContent>
         </ConversationListItemContent>
         <ConversationMenuContainer
            open={menuOpen}
            onClose={handleCloseMenu}
            anchorReference="anchorPosition"
            anchorPosition={menuPosition}
         >
            {menuSchema.map(({ icon, text, onClick }, i) => (
               <MoreMenuItem
                  key={i}
                  icon={icon}
                  text={text}
                  onClick={onClick}
               />
            ))}
         </ConversationMenuContainer>
      </ConversationListItemContainer>
   )
}

export default ConversationsListItem
