import {
   getIsChangePass,
   getIsLanguage,
   getIsMFA,
   getIsPrivacy,
   getIsProfile,
   getIsSettings,
} from '../../../../store/slices/settingsSlice'
import { MainSettingsContainer, ScrollMainSettingsContainer } from './styles'
import useScrollable from '../../../../hooks/useScrollable'
import { useAppSelector } from '../../../../hooks'
import SettingsContent from '../SettingsContent'
import SettingsHeader from '../SettingsHeader'
import SettingsList from '../SettingsList'
import { shallowEqual } from 'react-redux'
import { useSpring } from 'react-spring'
import React, { useRef } from 'react'

const MainSettings = React.memo(() => {
   const isMFA: boolean = useAppSelector(getIsMFA, shallowEqual)
   const isChangePass: boolean = useAppSelector(getIsChangePass, shallowEqual)
   const isPrivacy: boolean = useAppSelector(getIsPrivacy, shallowEqual)
   const isProfile: boolean = useAppSelector(getIsProfile, shallowEqual)
   const isSettings: boolean = useAppSelector(getIsSettings, shallowEqual)
   const isLanguage: boolean = useAppSelector(getIsLanguage, shallowEqual)
   const containerRef = useRef<HTMLElement>(null)
   const canScroll = useScrollable(containerRef)

   const animation = useSpring({
      transform: isSettings ? 'translateX(0%)' : 'translateX(100%)',
   })
   const hidden =
      !isSettings ||
      isProfile ||
      isLanguage ||
      isPrivacy ||
      isChangePass ||
      isMFA

   return (
      <MainSettingsContainer hidden={hidden} style={animation}>
         <SettingsHeader />
         <ScrollMainSettingsContainer canScroll={canScroll} ref={containerRef}>
            <SettingsContent />
            <SettingsList />
         </ScrollMainSettingsContainer>
      </MainSettingsContainer>
   )
})

export default MainSettings
