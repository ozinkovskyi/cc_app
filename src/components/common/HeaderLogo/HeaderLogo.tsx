import AnalyticsService from '../../../services/analyticsService'
import { InteractionEvents } from '../../../models/analitycs'
import mobLogo from '../../../assets/img/logo_small_Be.svg'
import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '../../../models/router/IRoute'
import desktopLogo from '../../../assets/img/logo.svg'
import { HeaderLogoContainer } from './styles'
import React from 'react'

interface Props {
   pageName: string
   isMob?: boolean
}

const HeaderLogo: React.FC<Props> = ({ pageName, isMob = false }) => {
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
         <img src={isMob ? mobLogo : desktopLogo} alt="header-logo-be-closer" />
      </HeaderLogoContainer>
   )
}

export default HeaderLogo
