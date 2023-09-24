import {
   MessageMenuContainer,
   MsgContainer,
   MsgWrapper,
   MenuItem,
   DeleteIco,
   CopyIco,
} from './styles'
import { IMenuItem } from '../Sidebar/components/MainSidebar/components/SidebarHeader/components/SiderbarMenu'
import React, {
   forwardRef,
   useCallback,
   useEffect,
   useRef,
   useState,
} from 'react'
import { formattedDate, getShiftDate, highlightSearchText } from '../../utils'
import { selectedConversationId } from '../../store/slices/conversationSlice'
import { selectSearchText } from '../../store/slices/searchSlice'
import { removeMessage } from '../../store/slices/messageSlice'
import AnalyticsService from '../../services/analyticsService'
import { ModalTypes } from '../../models/storeModels/IModal'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { InteractionEvents } from '../../models/analitycs'
import { openModal } from '../../store/slices/modalSlice'
import { useTranslation } from 'react-i18next'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'

interface MessageProps {
   content: string
   id: string
   role: 'user' | 'assistant' | 'system'
   date: string
   onClick?: () => void
}

const MessageComponent = forwardRef<HTMLDivElement, MessageProps>(
   ({ content, id, role, date, onClick }, ref) => {
      const [menuOpen, setMenuOpen] = useState(false)
      const [menuPosition, setMenuPosition] = useState<
         | {
              left: number
              top: number
           }
         | undefined
      >()
      const menuRef = useRef<HTMLDivElement>(null)
      const conversationId = useAppSelector(
         selectedConversationId,
         shallowEqual
      )
      const searchText: string = useAppSelector(selectSearchText, shallowEqual)
      const dispatch = useAppDispatch()
      const { t } = useTranslation()
      const shiftDate = getShiftDate(content.length)

      const handleDelete = useCallback(() => {
         if (conversationId && id) {
            dispatch(removeMessage({ conversationId, messageId: id }))
         }
         setMenuOpen(false)
      }, [conversationId, id, dispatch])

      const handleContextMenu = (event: React.MouseEvent<HTMLDivElement>) => {
         event.preventDefault()
         const { clientX, clientY } = event
         setMenuPosition({ left: clientX, top: clientY })
         setMenuOpen(true)
      }

      const handleClose = () => {
         setMenuOpen(false)
      }

      const handleDeleteModal = () => {
         dispatch(
            openModal({
               open: true,
               type: ModalTypes.DELETE_MESSAGE,
               onClick: handleDelete,
               modalBody: {
                  title: t('modals.delete_message.title'),
                  children: t('modals.delete_message.subtitle'),
               },
            })
         )
         handleClose()
      }

      const handleCopy = useCallback(() => {
         navigator.clipboard
            .writeText(content)
            .then(() => {
               AnalyticsService.track(InteractionEvents.CTA_MESSAGE_COPIED, {})
            })
            .then(() => {
               console.log('Copying to clipboard was successful!')
            })
            .catch((err) => {
               console.error('Could not copy text: ', err)
            })
      }, [content])

      const handleOutsideClick = useCallback((e: MouseEvent) => {
         if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
            setMenuOpen(false)
         }
      }, [])

      useEffect(() => {
         if (menuOpen) {
            document.addEventListener('mousedown', handleOutsideClick)
         }
         return () => {
            document.removeEventListener('mousedown', handleOutsideClick)
         }
      }, [menuOpen, handleOutsideClick])

      const menuSchema: IMenuItem[] = [
         {
            icon: <CopyIco />,
            text: t('context_menu.copy'),
            onClick: handleCopy,
         },
         {
            icon: <DeleteIco />,
            text: t('context_menu.delete'),
            onClick: handleDeleteModal,
         },
      ]

      return (
         <MsgWrapper role={role} ref={ref} onClick={onClick}>
            <MsgContainer
               onContextMenu={handleContextMenu}
               ref={menuRef}
               role={role}
               shiftDate={shiftDate}
            >
               <Typography variant="body1">
                  {searchText
                     ? highlightSearchText(content, searchText)
                     : content}
               </Typography>
               <Typography variant="body2">{formattedDate(date)}</Typography>
            </MsgContainer>
            <MessageMenuContainer
               open={menuOpen}
               onClose={handleClose}
               anchorReference="anchorPosition"
               anchorPosition={menuPosition}
            >
               {menuSchema.map(({ icon, text, onClick }, i) => (
                  <MenuItem onClick={onClick} key={i}>
                     {icon} <Typography variant="subtitle2">{text}</Typography>
                  </MenuItem>
               ))}
            </MessageMenuContainer>
         </MsgWrapper>
      )
   }
)

MessageComponent.displayName = 'MessageComponent'

const Message = React.memo(MessageComponent)

export default Message
