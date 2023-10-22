import { PrivacyContainer, PrivacyHeaderContainer } from './styled'
import smallLogo from '../../assets/img/logo/logo_small_Be.svg'
import { ROUTES } from '../../models/router/IRoute'
import logo from '../../assets/img/logo/logo.svg'
import { useNavigate } from 'react-router-dom'
import { useMediaQuery } from '@mui/material'
import { device } from '../../theme'
import React from 'react'

const Terms = () => {
   const isMobile = useMediaQuery(() => device.xs.max)
   const navigate = useNavigate()

   const handleClick = () => {
      navigate(ROUTES.HOME)
   }

   return (
      <PrivacyContainer>
         <PrivacyHeaderContainer>
            <img
               src={isMobile ? smallLogo : logo}
               alt="be-closer-logo"
               onClick={handleClick}
            />
         </PrivacyHeaderContainer>
      </PrivacyContainer>
   )
}

export default Terms
