import DesktopThemeToggle from './components/DesktopThemeToggle'
import { THEMES } from '../../../../../../../../constants'
import MobThemeToggle from './components/MobThemeToggle'
import { device } from '../../../../../../../../theme'
import { useMediaQuery } from '@mui/material'
import { ThemeToggleWrapper } from './styles'
import React, { useState } from 'react'

const ThemeToggle = () => {
   const [currentTheme, setCurrentTheme] = useState(THEMES.DARK)
   const isMobile = useMediaQuery(() => device.md.max)

   return (
      <ThemeToggleWrapper>
         {isMobile ? (
            <MobThemeToggle
               currentTheme={currentTheme}
               setCurrentTheme={setCurrentTheme}
            />
         ) : (
            <DesktopThemeToggle
               currentTheme={currentTheme}
               setCurrentTheme={setCurrentTheme}
            />
         )}
      </ThemeToggleWrapper>
   )
}

export default ThemeToggle
