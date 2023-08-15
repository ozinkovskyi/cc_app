import { IMenuItem } from '../../../../../../Sidebar/components/SidebarHeader/components/SiderbarMenu'
import AnalyticsService from '../../../../../../../services/analyticsService'
import { ModalTypes } from '../../../../../../../models/storeModels/IModal'
import { InteractionEvents } from '../../../../../../../models/analitycs'
import { openModal } from '../../../../../../../store/slices/modalSlice'
import { DeleteIco, MoreIco, MoreMenuContainer } from './styles'
import { useAppDispatch } from '../../../../../../../hooks'
import { IconButton } from '@mui/material'
import MoreMenuItem from './MoreMenuItem'
import React, { useState } from 'react'

const MoreMenu = () => {
   const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
   const dispatch = useAppDispatch()

   const handleOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
      AnalyticsService.track(
         InteractionEvents.CONVERSATION_HEADER_MENU_CLICKED,
         {}
      )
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
               title: 'Are you sure to want to delete this conversation?',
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
