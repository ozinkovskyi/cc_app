import { MenuIco, SidebarHeaderContainer } from './styles'
import SidebarSearch from './SidebarSearch'
import { IconButton } from '@mui/material'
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
