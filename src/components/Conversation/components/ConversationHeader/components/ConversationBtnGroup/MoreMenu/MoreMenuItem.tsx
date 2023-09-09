import { IMenuItem } from '../../../../../../Sidebar/components/MainSidebar/components/SidebarHeader/components/SiderbarMenu'
import { Typography } from '@mui/material'
import { MenuItem } from './styles'
import React from 'react'

const MoreMenuItem: React.FC<IMenuItem> = ({ icon, text, onClick }) => (
   <MenuItem onClick={onClick}>
      {icon} <Typography variant="subtitle2">{text}</Typography>
   </MenuItem>
)

export default MoreMenuItem
