import {
   removeConversation,
   selectedConversationId,
} from '../../../../../../../store/slices/conversationSlice'
import { IMenuItem } from '../../../../../../Sidebar/components/SidebarHeader/components/SiderbarMenu'
import { ModalTypes } from '../../../../../../../models/storeModels/IModal'
import { openModal } from '../../../../../../../store/slices/modalSlice'
import { IGlobalState } from '../../../../../../../models/storeModels'
import { DeleteIco, MoreIco, MoreMenuContainer } from './styles'
import { useAppDispatch } from '../../../../../../../hooks'
import { IconButton } from '@mui/material'
import MoreMenuItem from './MoreMenuItem'
import { useSelector } from 'react-redux'
import React, { useState } from 'react'

const MoreMenu = () => {
   const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
   const dispatch = useAppDispatch()

   const handleOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
      setAnchorEl(event.currentTarget)
   }

   const handleClose = () => {
      setAnchorEl(null)
   }

   const handleDeleteModal = () => {
      dispatch(
         openModal({
            open: true,
            type: ModalTypes.DELETE_CONVERSATION,
            modalBody: {
               title: 'Are you sure ?',
               children: null,
            },
         })
      )
      handleClose()
   }

   const menuSchema: IMenuItem[] = [
      {
         icon: <DeleteIco />,
         text: 'Delete chat',
         onClick: handleDeleteModal,
      },
   ]

   return (
      <>
         <IconButton onClick={handleOpen}>
            <MoreIco />
         </IconButton>
         <MoreMenuContainer
            anchorEl={anchorEl}
            open={anchorEl != null}
            onClose={handleClose}
         >
            {menuSchema.map(({ icon, text, onClick }, i) => (
               <MoreMenuItem
                  key={i}
                  icon={icon}
                  text={text}
                  onClick={onClick}
               />
            ))}
         </MoreMenuContainer>
      </>
   )
}

export default MoreMenu
