import { SettingsWrapper } from './styles'
import React, { lazy } from 'react'
const Profile = lazy(() => import('../Profile'))
const MainSettings = lazy(() => import('./components/MainSettings'))

const Settings: React.FC = () => {
   return (
      <SettingsWrapper>
         <MainSettings />
         <Profile />
      </SettingsWrapper>
   )
}

export default Settings
