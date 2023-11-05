import { getIsSettings } from '../../store/slices/settingsSlice'
import { useAppSelector } from '../../hooks'
import { shallowEqual } from 'react-redux'
import { SettingsWrapper } from './styles'
import React, { lazy } from 'react'

const MFA = lazy(() => import('./components/MFA'))
const ChangePass = lazy(() => import('./components/ChangePass'))
const Privacy = lazy(() => import('./components/Privacy'))
const Profile = lazy(() => import('./components/Profile'))
const Language = lazy(() => import('./components/Language'))
const MainSettings = lazy(() => import('./components/MainSettings'))

const Settings: React.FC = () => {
   const isSettings: boolean = useAppSelector(getIsSettings, shallowEqual)

   return (
      <SettingsWrapper hidden={!isSettings}>
         <MainSettings />
         <Profile />
         <Language />
         <Privacy />
         <ChangePass />
         <MFA />
      </SettingsWrapper>
   )
}

export default Settings
