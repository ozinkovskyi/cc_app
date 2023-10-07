import { THEMES } from '../../../../../../../../../../constants'
import DesktopThemeToggle from './components/DesktopThemeToggle'
import { device } from '../../../../../../../../../../theme'
import MobThemeToggle from './components/MobThemeToggle'
import { useMediaQuery } from '@mui/material'
import React, { useState } from 'react'

const ThemeToggle = () => {
   const [currentTheme, setCurrentTheme] = useState(THEMES.DARK)
   const isMobile = useMediaQuery(() => device.md.max)

   return (
      <>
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
      </>
   )
}

export default ThemeToggle
