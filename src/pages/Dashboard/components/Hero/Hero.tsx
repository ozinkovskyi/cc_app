import {
   HeroContainer,
   HeroContentSubTitle,
   HeroContentSubTitleWrapper,
   HeroContentTitle,
   HeroSubtitleTypography,
   HeroSubtitleBtn,
   GlowEffect,
} from './styles'
import mobLogo from '../../../../assets/img/logo/be-closer-title-small.svg'
import logo from '../../../../assets/img/logo/be_closer_title.svg'
import HeroLinkBlock from './components/HeroLinkBlock'
import { HERO_LABELS } from '../../../../constants'
import React, { useState, useEffect } from 'react'
import HeroBottom from './components/HeroBottom'
import { useMediaQuery } from '@mui/material'

const Hero: React.FC = () => {
   const isMobile = useMediaQuery(() => '(max-width: 750px)')

   const [currIndex, setCurrIndex] = useState<number>(0)

   useEffect(() => {
      const interval = setInterval(() => {
         setCurrIndex((prevIndex) => (prevIndex + 1) % HERO_LABELS.length)
      }, 2500)

      return () => clearInterval(interval)
   }, [])

   return (
      <HeroContainer>
         <HeroContentTitle>
            {isMobile ? (
               <img src={mobLogo} alt="be-closer-logo" />
            ) : (
               <img src={logo} alt="be-closer-logo" />
            )}
         </HeroContentTitle>
         <HeroContentSubTitleWrapper>
            <HeroContentSubTitle>
               The AI chathub for engagement with
            </HeroContentSubTitle>
            <HeroSubtitleBtn>
               <GlowEffect>
                  {HERO_LABELS.map((label, i) => (
                     <HeroSubtitleTypography
                        variant={'h2'}
                        key={label}
                        className={currIndex === i ? 'active' : 'inactive'}
                     >
                        {label}
                     </HeroSubtitleTypography>
                  ))}
               </GlowEffect>
            </HeroSubtitleBtn>
         </HeroContentSubTitleWrapper>
         <HeroLinkBlock />
         <HeroBottom />
      </HeroContainer>
   )
}

export default Hero
