import {
   THEMES,
   ThemeType,
} from '../../../../../../../../../../../../constants'
import { LightLine, ThemeOptionContainer, ThemeToggleContainer } from './styles'
import React, { useState } from 'react'

interface Props {
   currentTheme: ThemeType
   setCurrentTheme: React.Dispatch<React.SetStateAction<ThemeType>>
}

const DesktopThemeToggle: React.FC<Props> = ({
   currentTheme,
   setCurrentTheme,
}) => {
   const [hoveredTheme, setHoveredTheme] = useState<string | null>(null)

   const handleMouseEnter = (theme: ThemeType) => {
      setHoveredTheme(theme)
   }

   const handleMouseLeave = () => {
      setHoveredTheme(null)
   }

   const handleThemeChange = (newTheme: ThemeType) => {
      if (currentTheme !== newTheme) {
         setCurrentTheme(newTheme)
      }
   }

   return (
      <ThemeToggleContainer>
         {Object.values(THEMES).map((theme) => (
            <ThemeOptionContainer
               key={theme}
               onClick={() => handleThemeChange(theme)}
               onMouseEnter={() => handleMouseEnter(theme)}
               onMouseLeave={handleMouseLeave}
               active={currentTheme === theme}
            >
               {theme}
            </ThemeOptionContainer>
         ))}
         <LightLine selected={hoveredTheme || currentTheme} />
      </ThemeToggleContainer>
   )
}

export default DesktopThemeToggle
