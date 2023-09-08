import { SettingsHeaderContainer, SettingsHeaderContentWrapper } from './styles'

import SettingsBackArrow from './components/SettingsBackArrow'
import SettingsMoreMenu from './components/SettingsMoreMenu'
import SettingsEditBtn from './components/SettingsEditBtn'
import { Typography } from '@mui/material'
import React from 'react'

const SidebarHeader = () => {
   return (
      <SettingsHeaderContainer>
         <SettingsHeaderContentWrapper>
            <SettingsBackArrow />
            <Typography variant={'h3'}>Settings</Typography>
         </SettingsHeaderContentWrapper>
         <SettingsHeaderContentWrapper>
            <SettingsEditBtn />
            <SettingsMoreMenu />
         </SettingsHeaderContentWrapper>
      </SettingsHeaderContainer>
   )
}

export default SidebarHeader
