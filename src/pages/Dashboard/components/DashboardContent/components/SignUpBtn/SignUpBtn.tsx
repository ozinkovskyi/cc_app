import {
   InteractionEvents,
   PageNames,
} from '../../../../../../models/analitycs'
import AnalyticsService from '../../../../../../services/analyticsService'
import { ROUTES } from '../../../../../../models/router/IRoute'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button, ButtonWrapper } from './styles'
import { Typography } from '@mui/material'
import React from 'react'

const SignUpBtn = () => {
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
      <ButtonWrapper>
         <Button onClick={handleSignUpClick}>
            <Typography variant={'body1'}>Create an account</Typography>
         </Button>
      </ButtonWrapper>
   )
}

export default SignUpBtn
