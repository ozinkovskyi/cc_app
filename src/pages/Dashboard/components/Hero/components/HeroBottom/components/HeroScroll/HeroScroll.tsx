import {
   HeroScrollContainer,
   HeroScrollLabel,
   ScrollArrow,
   ScrollBtn,
} from './styles'
import React, { MouseEvent } from 'react'

const HeroScroll: React.FC = () => {
   const handleScroll = (e: MouseEvent<HTMLDivElement>) => {
      e.preventDefault()
      const anchorElement = document.getElementById('content')
      if (anchorElement) {
         anchorElement.scrollIntoView({ behavior: 'smooth' })
      }
   }

   return (
      <HeroScrollContainer onClick={handleScroll}>
         <HeroScrollLabel>Scroll to explore</HeroScrollLabel>
         <ScrollBtn>
            <ScrollArrow />
         </ScrollBtn>
      </HeroScrollContainer>
   )
}

export default HeroScroll
