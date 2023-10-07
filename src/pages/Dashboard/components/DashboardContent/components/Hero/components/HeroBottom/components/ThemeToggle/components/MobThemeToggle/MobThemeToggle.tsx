import {
   THEMES,
   ThemeType,
} from '../../../../../../../../../../../../constants'
import { DarkIco, LightIco, ThemeToggleBtn } from './styles'
import React from 'react'

interface Props {
   currentTheme: ThemeType
   setCurrentTheme: React.Dispatch<React.SetStateAction<ThemeType>>
}
const MobThemeToggle: React.FC<Props> = ({ currentTheme, setCurrentTheme }) => {
   const handleThemeToggleClick = () => {
      setCurrentTheme((prev) =>
         prev === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT
      )
   }

   return (
      <ThemeToggleBtn
         onClick={handleThemeToggleClick}
         selected={currentTheme}
         disableRipple
      >
         <span className={currentTheme === THEMES.DARK ? 'fadeOut' : 'fadeIn'}>
            <LightIco />
         </span>
         <span className={currentTheme === THEMES.LIGHT ? 'fadeOut' : 'fadeIn'}>
            <DarkIco />
         </span>
      </ThemeToggleBtn>
   )
}

export default MobThemeToggle
