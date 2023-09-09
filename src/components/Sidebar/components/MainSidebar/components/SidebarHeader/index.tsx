import { SidebarHeaderContainer } from './styles'

import SidebarSearch from './components/SidebarSearch'
import SidebarMenu from './components/SiderbarMenu'
import React from 'react'

const SidebarHeader = () => {
   return (
      <SidebarHeaderContainer>
         <SidebarMenu />
         <SidebarSearch />
      </SidebarHeaderContainer>
   )
}

export default SidebarHeader
