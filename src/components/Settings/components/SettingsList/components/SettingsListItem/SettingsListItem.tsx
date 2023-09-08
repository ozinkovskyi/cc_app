import { SettingsListItemContainer } from './styles'
import { IMenuItem } from '../../SettingsList'
import { Typography } from '@mui/material'
import React from 'react'

const SettingsListItem: React.FC<IMenuItem> = ({ text, icon, onClick }) => {
   return (
      <SettingsListItemContainer onClick={onClick}>
         {icon} <Typography variant={'body1'}>{text}</Typography>
      </SettingsListItemContainer>
   )
}

export default SettingsListItem
