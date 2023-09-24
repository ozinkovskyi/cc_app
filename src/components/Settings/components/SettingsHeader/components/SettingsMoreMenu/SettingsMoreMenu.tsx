import { IMenuItem } from '../../../../../Sidebar/components/MainSidebar/components/SidebarHeader/components/SiderbarMenu'
import AnalyticsService from '../../../../../../services/analyticsService'
import { LogoutIco, MoreIco, SettingsMoreMenuContainer } from './styles'
import { logoutUser } from '../../../../../../store/slices/userSlice'
import Analytics from '../../../../../../services/analyticsService'
import { UserEvents } from '../../../../../../models/analitycs'
import SettingsMoreMenuItem from './SettingsMoreMenuItem'
import { useAppDispatch } from '../../../../../../hooks'
import { useTranslation } from 'react-i18next'
import { IconButton } from '@mui/material'
import { useState } from 'react'

const SettingsMoreMenu = () => {
   const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
   const { t } = useTranslation()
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
      //TODO:: replace AnalyticsService
      // AnalyticsService.track(
      //    InteractionEvents.CONVERSATION_HEADER_MENU_CLICKED,
      //    {}
      // )
      setAnchorEl(event.currentTarget)
   }

   const handleClose = () => {
      setAnchorEl(null)
   }

   const menuSchema: IMenuItem[] = [
      {
         icon: <LogoutIco />,
         text: t('context_menu.logout'),
         onClick: handleLogout,
      },
   ]

   return (
      <>
         <IconButton onClick={handleOpen}>
            <MoreIco />
         </IconButton>
         <SettingsMoreMenuContainer
            anchorEl={anchorEl}
            open={anchorEl != null}
            onClose={handleClose}
         >
            {menuSchema.map(({ icon, text, onClick }, i) => (
               <SettingsMoreMenuItem
                  key={i}
                  icon={icon}
                  text={text}
                  onClick={onClick}
               />
            ))}
         </SettingsMoreMenuContainer>
      </>
   )
}

export default SettingsMoreMenu
