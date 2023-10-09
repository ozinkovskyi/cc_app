import ThemeToggle from './components/ThemeToggle'
import HeroScroll from './components/HeroScroll'
import { HeroBottomContainer } from './styles'
import React from 'react'

const HeroBottom = () => {
   return (
      <HeroBottomContainer>
         <ThemeToggle />
         <HeroScroll />
      </HeroBottomContainer>
   )
}

export default HeroBottom
