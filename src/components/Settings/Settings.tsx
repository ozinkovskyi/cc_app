import MainSettings from './components/MainSettings'
import { SettingsWrapper } from './styles'
import React from 'react'
const Profile = React.lazy(() => import('../Profile'))

const Settings: React.FC = () => {
   return (
      <SettingsWrapper>
         <MainSettings />
         <Profile />
      </SettingsWrapper>
   )
}

export default Settings
