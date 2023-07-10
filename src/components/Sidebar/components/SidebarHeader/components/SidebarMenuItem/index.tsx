import { ISidebarMenuItem } from '../SiderbarMenu'
import { MenuItem } from './styles'
import React from 'react'

const SidebarMenuItem: React.FC<ISidebarMenuItem> = ({
   icon,
   text,
   onClick,
}) => (
   <MenuItem onClick={onClick}>
      {icon} {text}
   </MenuItem>
)

export default SidebarMenuItem
