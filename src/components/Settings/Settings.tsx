import MainSettings from './components/MainSettings'
import { SettingsWrapper } from './styles'
import Profile from '../Profile'
import React from 'react'

const Settings: React.FC = () => {
   return (
      <SettingsWrapper>
         <MainSettings />
         <Profile />
      </SettingsWrapper>
   )
}

export default Settings
