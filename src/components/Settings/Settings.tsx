import { SettingsWrapper } from './styles'
import React, { lazy } from 'react'
const Privacy = lazy(() => import('../Privacy'))
const Profile = lazy(() => import('../Profile'))
const Language = lazy(() => import('../Language'))
const MainSettings = lazy(() => import('./components/MainSettings'))

const Settings: React.FC = () => {
   return (
      <SettingsWrapper>
         <MainSettings />
         <Profile />
         <Language />
         <Privacy />
      </SettingsWrapper>
   )
}

export default Settings
