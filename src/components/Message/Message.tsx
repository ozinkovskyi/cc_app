import {
   MessageMenuContainer,
   MsgContainer,
   MsgWrapper,
   MenuItem,
   DeleteIco,
} from './styles'
import { IMenuItem } from '../Sidebar/components/SidebarHeader/components/SiderbarMenu'
import { selectedConversationId } from '../../store/slices/conversationSlice'
import { selectSearchText } from '../../store/slices/searchSlice'
import { formattedDate, highlightSearchText } from '../../utils'
import React, { forwardRef, useCallback, useState } from 'react'
import { removeMessage } from '../../store/slices/messageSlice'
import { ModalTypes } from '../../models/storeModels/IModal'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { openModal } from '../../store/slices/modalSlice'
import { IGlobalState } from '../../models/storeModels'
import { Typography } from '@mui/material'

interface MessageProps {
   content: string
   id: string
   role: 'user' | 'assistant' | 'system'
   date: string
   onClick?: () => void
}

const Message = forwardRef<HTMLDivElement, MessageProps>(
   ({ content, id, role, date, onClick }, ref) => {
      const [menuOpen, setMenuOpen] = useState(false)
      const [menuPosition, setMenuPosition] = useState<
         | {
              left: number
              top: number
           }
         | undefined
      >()
      const conversationId = useAppSelector((state: IGlobalState) =>
         selectedConversationId(state)
      )
      const searchText: string = useAppSelector(selectSearchText)

      const dispatch = useAppDispatch()

      const handleDelete = useCallback(() => {
         if (conversationId && id) {
            dispatch(removeMessage({ conversationId, messageId: id }))
         }
         setMenuOpen(false)
      }, [])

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
                  title: 'Are you sure to want to delete this message?',
                  children: null,
               },
            })
         )
         handleClose()
      }

      const menuSchema: IMenuItem[] = [
         {
            icon: <DeleteIco />,
            text: 'Delete',
            onClick: handleDeleteModal,
         },
      ]
      return (
         <MsgWrapper role={role} ref={ref} onClick={onClick}>
            <MsgContainer onContextMenu={handleContextMenu}>
               <Typography variant="body1">
                  {searchText
                     ? highlightSearchText(content, searchText)
                     : content}
               </Typography>
               <Typography variant="subtitle1" sx={{ textAlign: 'right' }}>
                  {formattedDate(date)}
               </Typography>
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

Message.displayName = 'Message'

export default Message
