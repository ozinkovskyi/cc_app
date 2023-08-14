import {
   DashboardHeaderBtnGroup,
   DashboardHeaderContainer,
   LoginBtn,
   SignUpBtn,
} from './styles'

import HeaderLogo from '../../../../components/common/HeaderLogo'
import { ROUTES } from '../../../../models/router/IRoute'
import { useNavigate } from 'react-router-dom'
import React from 'react'

const DashboardHeader = () => {
   const navigate = useNavigate()

   const handleLoginClick = () => {
      navigate(ROUTES.LOGIN)
   }

   const handleSignUpClick = () => {
      navigate(ROUTES.SIGNUP)
   }

   return (
      <DashboardHeaderContainer>
         <HeaderLogo />
         <DashboardHeaderBtnGroup>
            <LoginBtn onClick={handleLoginClick} variant="body1">
               Log in
            </LoginBtn>
            <SignUpBtn onClick={handleSignUpClick}>Create an account</SignUpBtn>
         </DashboardHeaderBtnGroup>
      </DashboardHeaderContainer>
   )
}

export default DashboardHeader
