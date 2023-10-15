import {
   HeroContainer,
   HeroContentSubTitle,
   HeroContentSubTitleWrapper,
   HeroContentTitle,
   HeroSubtitleTypography,
   HeroSubtitleBtn,
} from './styles'
import logo from '../../../../assets/img/logo/be_closer_title.svg'
import HeroLinkBlock from './components/HeroLinkBlock'
import React, { useState, useEffect } from 'react'
import HeroBottom from './components/HeroBottom'

const Hero: React.FC = () => {
   const labels: string[] = ['Influencers', 'Artists', 'Actors']
   const [currIndex, setCurrIndex] = useState<number>(0)

   useEffect(() => {
      const interval = setInterval(() => {
         setCurrIndex((prevIndex) => (prevIndex + 1) % labels.length)
      }, 2500)

      return () => clearInterval(interval)
   }, [])

   return (
      <HeroContainer>
         <HeroContentTitle>
            <img src={logo} alt="be-closer-logo" />
         </HeroContentTitle>
         <HeroContentSubTitleWrapper>
            <HeroContentSubTitle>
               The AI chathub for engagement with
            </HeroContentSubTitle>
            <HeroSubtitleBtn disableRipple>
               {labels.map((label, i) => (
                  <HeroSubtitleTypography
                     variant={'h2'}
                     key={label}
                     className={currIndex === i ? 'active' : 'inactive'}
                  >
                     {label}
                  </HeroSubtitleTypography>
               ))}
            </HeroSubtitleBtn>
         </HeroContentSubTitleWrapper>
         <HeroLinkBlock />
         <HeroBottom />
      </HeroContainer>
   )
}

export default Hero
