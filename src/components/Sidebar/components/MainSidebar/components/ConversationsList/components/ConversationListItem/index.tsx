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
import { formattedDate, truncateStr } from '../../../../../../../../utils'
import TypingIndicator from '../../../../../../../common/TypingIndicator'
import React, { ReactElement, useCallback, useState } from 'react'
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
      interlocutor: { name, img },
      latestMessage: { text, createdAt },
   } = conversation || {}
   const message: string = text ? truncateStr(text, 27) : ''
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
               title: 'Delete Conversation',
               children: 'Are you sure to want to delete this conversation?',
            },
         })
      )
      handleCloseMenu()
   }

   const menuSchema: IMenuItem[] = [
      {
         icon: <DeleteIco />,
         text: 'Delete chat',
         onClick: handleDeleteModal,
      },
   ]

   return (
      <ConversationListItemContainer
         onClick={() => handleConversationSelect(conversation)}
         onContextMenu={handleContextMenu}
         selected={selected}
      >
         {/*TEMPORARY MOCK*/}
         <AvatarImg src={''} />
         <ConversationListItemContent>
            <FirstRowContent>
               <Typography variant="h4">{name}</Typography>
               <Typography variant="subtitle1">{date}</Typography>
            </FirstRowContent>
            <SecondRowContent variant="body2">
               {loading && selected ? (
                  <TypingIndicator type="variant2" />
               ) : (
                  message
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
