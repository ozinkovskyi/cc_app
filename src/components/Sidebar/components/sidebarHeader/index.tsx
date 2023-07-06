import { MenuIco, SidebarHeaderContainer } from './styles'
import { IconButton, Typography } from '@mui/material'
import SidebarSearch from './sidebarSearch'
import React from 'react'

const SidebarHeader = () => {
   return (
      <SidebarHeaderContainer>
         <IconButton>
            <MenuIco />
         </IconButton>
         <SidebarSearch />
      </SidebarHeaderContainer>
   )
}

export default SidebarHeader
