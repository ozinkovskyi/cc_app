import { IMenuItem } from '../../../../../../Sidebar/components/MainSidebar/components/SidebarHeader/components/SiderbarMenu'
import {
   InteractionEvents,
   SearchEvents,
} from '../../../../../../../models/analitycs'
import { toggleMobSearch } from '../../../../../../../store/slices/searchSlice'
import AnalyticsService from '../../../../../../../services/analyticsService'
import { ModalTypes } from '../../../../../../../models/storeModels/IModal'
import { openModal } from '../../../../../../../store/slices/modalSlice'
import { DeleteIco, MoreIco, MoreMenuContainer } from './styles'
import { useAppDispatch } from '../../../../../../../hooks'
import { SearchIco } from '../ConversationSearch/styles'
import { device } from '../../../../../../../theme'
import { useTranslation } from 'react-i18next'
import { useMediaQuery } from '@mui/material'
import { IconButton } from '@mui/material'
import MoreMenuItem from './MoreMenuItem'
import React, { useState } from 'react'

const MoreMenu = () => {
   const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
   const dispatch = useAppDispatch()
   const { t } = useTranslation()
   const isShow = useMediaQuery(`${device.sm.max}`)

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
               title: t('modals.delete_conversation.subtitle'),
               children: null,
            },
         })
      )
      handleClose()
   }

   const handleToggleSearch = () => {
      AnalyticsService.track(SearchEvents.SEARCHBAR_OPENED, {})
      dispatch(toggleMobSearch(true))
   }

   const menuSchema: IMenuItem[] = [
      ...(isShow
         ? [
              {
                 icon: <SearchIco />,
                 text: t('context_menu.search'),
                 onClick: handleToggleSearch,
              },
           ]
         : []),
      {
         icon: <DeleteIco />,
         text: t('context_menu.delete_chat'),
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
