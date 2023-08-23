import { Position } from '../../../pages/Dashboard/components/DashboardContent/DashboardContent'
import AnalyticsService from '../../../services/analyticsService'
import { InteractionEvents } from '../../../models/analitycs'
import { useLocation, useNavigate } from 'react-router-dom'
import { ROUTES } from '../../../models/router/IRoute'
import { HeaderLogoContainer } from './styles'
import React, { useState } from 'react'

const HeaderLogo = ({ pageName }: any) => {
   const [position, setPosition] = useState<Position>({ x: 0, y: 0 })
   const navigate = useNavigate()
   const location = useLocation()

   const handleClick = () => {
      AnalyticsService.track(InteractionEvents.HEADER_LOGO_CLICKED, {
         path_name: `${location.pathname}`,
         page_name: pageName,
      })
      navigate(ROUTES.HOME)
   }
   const handleMouseMove = (
      e: React.MouseEvent<HTMLDivElement, MouseEvent>
   ) => {
      const x = (e.clientX / window.innerWidth) * 200
      const y = (e.clientY / window.innerHeight) * 200
      setPosition({ x, y })
   }
   return (
      <HeaderLogoContainer
         bgPosition={position}
         onMouseMove={handleMouseMove}
         onClick={handleClick}
      >
         Be <span>{'>'}</span> Closer
      </HeaderLogoContainer>
   )
}

export default HeaderLogo
