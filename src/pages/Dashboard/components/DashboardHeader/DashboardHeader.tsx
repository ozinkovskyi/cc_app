import {
   DashboardHeaderBtnGroup,
   DashboardHeaderContainer,
   LoginBtn,
   SignUpBtn,
} from './styles'

import { InteractionEvents, PageNames } from '../../../../models/analitycs'
import AnalyticsService from '../../../../services/analyticsService'
import HeaderLogo from '../../../../components/common/HeaderLogo'
import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '../../../../models/router/IRoute'
import { Typography } from '@mui/material'
import React from 'react'

const DashboardHeader = () => {
   const navigate = useNavigate()
   const location = useLocation()
   const handleLoginClick = () => {
      AnalyticsService.track(InteractionEvents.HEADER_LOGIN_BTN_CLICKED, {
         path_name: `${location.pathname}`,
         page_name: PageNames.DASHBOARD,
      })
      navigate(ROUTES.LOGIN)
   }

   const handleSignUpClick = () => {
      AnalyticsService.track(InteractionEvents.HEADER_SIGNUP_BTN_CLICKED, {
         path_name: `${location.pathname}`,
         page_name: PageNames.DASHBOARD,
      })
      navigate(ROUTES.SIGNUP)
   }

   return (
      <DashboardHeaderContainer>
         <HeaderLogo pageName={PageNames.DASHBOARD} />
         <DashboardHeaderBtnGroup>
            <LoginBtn onClick={handleLoginClick} variant="body1">
               Log in
            </LoginBtn>
            <SignUpBtn onClick={handleSignUpClick}>
               <Typography variant={'body1'}>Create an account</Typography>
            </SignUpBtn>
         </DashboardHeaderBtnGroup>
      </DashboardHeaderContainer>
   )
}

export default DashboardHeader
