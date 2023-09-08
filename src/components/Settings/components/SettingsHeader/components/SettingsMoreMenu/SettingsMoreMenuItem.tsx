import React, { ReactElement } from 'react'
import { Typography } from '@mui/material'
import { MenuItem } from './styles'

interface IMenuItem {
   icon: ReactElement
   text: string
   onClick: () => void
}
const SettingsMoreMenuItem: React.FC<IMenuItem> = ({ icon, text, onClick }) => (
   <MenuItem onClick={onClick}>
      {icon} <Typography variant="subtitle2">{text}</Typography>
   </MenuItem>
)

export default SettingsMoreMenuItem
