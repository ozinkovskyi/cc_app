import { IMenuItem } from '../SiderbarMenu'
import { Typography } from '@mui/material'
import { MenuItem } from './styles'
import React from 'react'

const SidebarMenuItem: React.FC<IMenuItem> = ({ icon, text, onClick }) => (
   <MenuItem onClick={onClick}>
      {icon} <Typography variant="subtitle2">{text}</Typography>
   </MenuItem>
)

export default SidebarMenuItem
