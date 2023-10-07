import {
   HeroContainer,
   HeroContentSubTitle,
   HeroContentTitle,
   SignUpBtn,
} from './styles'
import {
   InteractionEvents,
   PageNames,
} from '../../../../../../models/analitycs'
import AnalyticsService from '../../../../../../services/analyticsService'
import { ROUTES } from '../../../../../../models/router/IRoute'
import { useLocation, useNavigate } from 'react-router-dom'
import { Typography, useMediaQuery } from '@mui/material'
import HeroLinkBlock from './components/HeroLinkBlock'
import { device } from '../../../../../../theme'
import HeroBottom from './components/HeroBottom'
import React from 'react'

const Hero = () => {
   const navigate = useNavigate()
   const location = useLocation()
   const isMobile = useMediaQuery(() => '(max-width: 600px)')

   const handleSignUpClick = () => {
      AnalyticsService.track(InteractionEvents.HEADER_SIGNUP_BTN_CLICKED, {
         path_name: `${location.pathname}`,
         page_name: PageNames.DASHBOARD,
      })
      navigate(ROUTES.SIGNUP)
   }

   return (
      <HeroContainer>
         <HeroContentTitle>
            Your virtual <br />
            connection <br />
            to the icons <br />
         </HeroContentTitle>
         <HeroContentSubTitle>
            Where familiar faces become <br />
            your dearest virtual friends
         </HeroContentSubTitle>
         <SignUpBtn onClick={handleSignUpClick}>
            <Typography variant={'body1'}>
               {isMobile ? 'Sign up' : 'Create an account'}
            </Typography>
         </SignUpBtn>
         <HeroLinkBlock />
         <HeroBottom />
      </HeroContainer>
   )
}

export default Hero
