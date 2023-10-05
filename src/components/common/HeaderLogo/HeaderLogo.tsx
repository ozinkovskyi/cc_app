import AnalyticsService from '../../../services/analyticsService'
import { InteractionEvents } from '../../../models/analitycs'
import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '../../../models/router/IRoute'
import logo from '../../../assets/img/logo.svg'
import { HeaderLogoContainer } from './styles'
import React from 'react'

interface Props {
   pageName: string
}

const HeaderLogo: React.FC<Props> = ({ pageName }) => {
   const navigate = useNavigate()
   const location = useLocation()

   const handleClick = () => {
      AnalyticsService.track(InteractionEvents.HEADER_LOGO_CLICKED, {
         path_name: `${location.pathname}`,
         page_name: pageName,
      })
      navigate(ROUTES.HOME)
   }

   return (
      <HeaderLogoContainer onClick={handleClick}>
         <img src={logo} alt="header-logo-be-closer" />
      </HeaderLogoContainer>
   )
}

export default HeaderLogo
