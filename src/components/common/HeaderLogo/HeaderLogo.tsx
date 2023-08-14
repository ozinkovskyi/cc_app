import { Position } from '../../../pages/Dashboard/components/DashboardContent/DashboardContent'
import { ROUTES } from '../../../models/router/IRoute'
import { useNavigate } from 'react-router-dom'
import { HeaderLogoContainer } from './styles'
import React, { useState } from 'react'

const HeaderLogo = () => {
   const [position, setPosition] = useState<Position>({ x: 0, y: 0 })
   const navigate = useNavigate()

   const handleClick = () => {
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
         BEYOND<span>AI</span>
      </HeaderLogoContainer>
   )
}

export default HeaderLogo
