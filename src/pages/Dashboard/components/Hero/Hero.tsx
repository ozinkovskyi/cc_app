import {
   HeroContainer,
   HeroContentSubTitle,
   HeroContentSubTitleWrapper,
   HeroContentTitle,
   HeroSubtitleTypography,
   HeroSubtitleBtn,
} from './styles'
import mobLogo from '../../../../assets/img/logo/be-closer-title-small.svg'
import logo from '../../../../assets/img/logo/be_closer_title.svg'
import HeroLinkBlock from './components/HeroLinkBlock'
import React, { useState, useEffect } from 'react'
import HeroBottom from './components/HeroBottom'
import { useMediaQuery } from '@mui/material'

const Hero: React.FC = () => {
   const isMobile = useMediaQuery(() => '(max-width: 750px)')
   const labels: string[] = [
      'Influencers',
      'Artists',
      'Actors',
      'Musicians',
      'YouTubers',
      'Bloggers',
      'Entrepreneurs',
      'Athletes',
      'Authors',
      'TV Personalities',
      'Fashion Icons',
      'Models',
      'Chefs',
      'Politicians',
      'Activists',
      'Scientists',
      'Tech Innovators',
      'Business Leaders',
      'Professional Gamers',
      'Podcasters',
      'Dancers',
      'Photographers',
      'Film Directors',
      'Visual Artists',
      'Comedians',
      'Social Media Stars',
      'Journalists',
      'Radio Personalities',
      'Motivational Speakers',
      'Illustrators',
      'Graphic Designers',
      'DJs',
      'Vloggers',
      'Stage Performers',
      'Screenwriters',
      'Cinematographers',
      'Fashion Designers',
      'Makeup Artists',
      'Public Speakers',
      'Environmentalists',
      'Historical Figures',
      'Fictional Characters',
      'Reality TV Stars',
      'Talk Show Hosts',
      'Philanthropists',
      'AI Personalities',
      'Anyone from your idols',
   ]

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
