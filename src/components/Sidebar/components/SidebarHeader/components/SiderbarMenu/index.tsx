import { ReactComponent as ProfileIco } from '@material-design-icons/svg/filled/manage_accounts.svg'
import { ReactComponent as SettingsIco } from '@material-design-icons/svg/filled/settings.svg'
import { ReactComponent as ExitIco } from '@material-design-icons/svg/filled/exit_to_app.svg'
import React, { ReactElement, useContext, useState } from 'react'
import { SidebarContext } from '../../../../context'
import SidebarMenuItem from '../SidebarMenuItem'
import { SidebarMenuContainer } from './styles'
import { IconButton } from '@mui/material'
import { MenuIco } from '../../styles'

export interface ISidebarMenuItem {
   icon: ReactElement
   text: string
   onClick: () => void
}

const SidebarMenu = () => {
   const { handleLogout } = useContext(SidebarContext)
   const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

   const handleOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
      setAnchorEl(event.currentTarget)
   }

   const handleClose = () => {
      setAnchorEl(null)
   }

   const menuSchema: ISidebarMenuItem[] = [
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
