import { getIsSettings } from '../../store/slices/settingsSlice'
import { ScrollContainer, SettingsContainer } from './styles'
import SettingsContent from './components/SettingsContent'
import SettingsHeader from './components/SettingsHeader'
import useScrollable from '../../hooks/useScrollable'
import SettingsList from './components/SettingsList'
import { useAppSelector } from '../../hooks'
import { shallowEqual } from 'react-redux'
import { useSpring } from 'react-spring'
import React, { useRef } from 'react'

const Settings: React.FC = () => {
   const isSettings: boolean = useAppSelector(getIsSettings, shallowEqual)
   const containerRef = useRef<HTMLElement>(null)
   const canScroll = useScrollable(containerRef)

   const animation = useSpring({
      transform: isSettings ? 'translateX(0%)' : 'translateX(100%)',
   })
   return (
      <SettingsContainer hidden={!isSettings} style={animation}>
         <SettingsHeader />
         <ScrollContainer canScroll={canScroll} ref={containerRef}>
            <SettingsContent />
            <SettingsList />
         </ScrollContainer>
      </SettingsContainer>
   )
}

export default Settings
