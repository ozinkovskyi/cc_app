import { LightLine, ThemeOptionContainer, ThemeToggleContainer } from './styles'
import { useState } from 'react'

const ThemeToggle = () => {
   const THEMES = {
      DARK: 'Dark',
      LIGHT: 'Light',
   }
   const [currentTheme, setCurrentTheme] = useState(THEMES.DARK)
   const [hoveredTheme, setHoveredTheme] = useState<string | null>(null)

   const handleMouseEnter = (theme: string) => {
      setHoveredTheme(theme)
   }

   const handleMouseLeave = () => {
      setHoveredTheme(null)
   }

   const handleThemeChange = (newTheme: string) => {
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

export default ThemeToggle
