import {
   InteractionEvents,
   PageNames,
} from '../../../../../../models/analitycs'
import { HeroContainer, HeroContentSubTitle, HeroContentTitle } from './styles'
import AnalyticsService from '../../../../../../services/analyticsService'
import { SignUpBtn } from '../../../../../../components/common/Buttons'
import { ROUTES } from '../../../../../../models/router/IRoute'
import { useLocation, useNavigate } from 'react-router-dom'
import HeroLinkBlock from './components/HeroLinkBlock'
import HeroBottom from './components/HeroBottom'
import { Typography } from '@mui/material'
import React from 'react'

const Hero = () => {
   const navigate = useNavigate()
   const location = useLocation()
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
            <Typography variant={'body1'}>Create an account</Typography>
         </SignUpBtn>
         <HeroLinkBlock />
         <HeroBottom />
      </HeroContainer>
   )
}

export default Hero
