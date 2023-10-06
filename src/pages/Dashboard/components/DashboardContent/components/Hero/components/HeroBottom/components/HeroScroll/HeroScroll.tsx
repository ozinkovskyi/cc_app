import {
   HeroScrollContainer,
   HeroScrollLabel,
   ScrollArrow,
   ScrollBtn,
} from './styles'
import React from 'react'

const HeroScroll = () => {
   return (
      <HeroScrollContainer>
         <HeroScrollLabel>Scroll to explore</HeroScrollLabel>
         <ScrollBtn>
            <ScrollArrow />
         </ScrollBtn>
      </HeroScrollContainer>
   )
}

export default HeroScroll
