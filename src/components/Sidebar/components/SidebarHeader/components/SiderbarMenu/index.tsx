import {
   removeInterlocutorsOptions,
   removeSelectedInterlocutor,
} from '../../../../../../store/slices/conversationSlice'
import { ReactComponent as ProfileIco } from '@material-design-icons/svg/filled/manage_accounts.svg'
import { ReactComponent as BugReportIco } from '@material-design-icons/svg/filled/bug_report.svg'
import { ReactComponent as SettingsIco } from '@material-design-icons/svg/filled/settings.svg'
import { ReactComponent as ExitIco } from '@material-design-icons/svg/filled/exit_to_app.svg'
import {
   InteractionEvents,
   UserEvents,
} from '../../../../../../models/analitycs'
import AnalyticsService from '../../../../../../services/analyticsService'
import { ModalTypes } from '../../../../../../models/storeModels/IModal'
import { openModal } from '../../../../../../store/slices/modalSlice'
import { logoutUser } from '../../../../../../store/slices/userSlice'
import Analytics from '../../../../../../services/analyticsService'
import { useAppDispatch } from '../../../../../../hooks'
import React, { ReactElement, useState } from 'react'
import SidebarMenuItem from '../SidebarMenuItem'
import { SidebarMenuContainer } from './styles'
import { IconButton } from '@mui/material'
import { MenuIco } from '../../styles'

export interface IMenuItem {
   icon: ReactElement
   text: string
   onClick: () => void
}

const SidebarMenu = () => {
   const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
   const dispatch = useAppDispatch()

   const handleLogout = async () => {
      try {
         await dispatch(logoutUser()).unwrap()
         AnalyticsService.track(UserEvents.LOGOUT, {})
         Analytics.reset()
         window.location.reload()
      } catch (e) {
         console.error(e)
      }
   }

   const handleOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
      AnalyticsService.track(InteractionEvents.BURGER_MENU_CLICKED, {})
      setAnchorEl(event.currentTarget)
   }

   const handleClose = () => {
      setAnchorEl(null)
   }

   const handleBugReportModal = () => {
      dispatch(
         openModal({
            open: true,
            type: ModalTypes.BUG_REPORT,
            modalBody: {
               title: 'Report bug',
               children: 'Please detail your problem or provide feedback.',
            },
         })
      )
   }

   const menuSchema: IMenuItem[] = [
      {
         icon: <ProfileIco />,
         text: 'Profile',
         onClick: handleClose,
      },
      {
         icon: <SettingsIco />,
         text: 'Settings',
         onClick: handleClose,
      },
      {
         icon: <BugReportIco />,
         text: 'Bug Report',
         onClick: handleBugReportModal,
      },
      {
         icon: <ExitIco />,
         text: 'Logout',
         onClick: handleLogout,
      },
   ]

   return (
      <>
         <IconButton onClick={handleOpen}>
            <MenuIco />
         </IconButton>
         <SidebarMenuContainer
            anchorEl={anchorEl}
            open={anchorEl != null}
            onClose={handleClose}
         >
            {menuSchema.map(({ icon, text, onClick }, i) => (
               <SidebarMenuItem
                  key={i}
                  icon={icon}
                  text={text}
                  onClick={onClick}
               />
            ))}
         </SidebarMenuContainer>
      </>
   )
}

export default SidebarMenu
