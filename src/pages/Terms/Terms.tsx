import smallLogo from '../../assets/img/logo/logo_small_Be.svg'
import { TermsContainer, TermsHeaderContainer } from './styled'
import { ROUTES } from '../../models/router/IRoute'
import logo from '../../assets/img/logo/logo.svg'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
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
      <TermsContainer>
         <TermsHeaderContainer>
            <img
               src={isMobile ? smallLogo : logo}
               alt="be-closer-logo"
               onClick={handleClick}
            />
         </TermsHeaderContainer>
      </TermsContainer>
   )
}

export default Terms
