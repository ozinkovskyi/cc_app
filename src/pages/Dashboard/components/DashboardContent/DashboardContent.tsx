import {
   DashboardContentContainer,
   DashboardContentSubTitle,
   DashboardContentTitle,
   DashboardContentWrapper,
} from './styles'

import React, { useState } from 'react'

export interface Position {
   x: number
   y: number
}

const DashboardContent: React.FC = () => {
   const [position, setPosition] = useState<Position>({ x: 0, y: 0 })

   const handleMouseMove = (
      e: React.MouseEvent<HTMLDivElement, MouseEvent>
   ) => {
      const x = (e.clientX / window.innerWidth) * 150
      const y = (e.clientY / window.innerHeight) * 150
      setPosition({ x, y })
   }

   return (
      <DashboardContentContainer>
         <DashboardContentWrapper>
            <DashboardContentTitle>
               Be<span>{'>'}</span>Closer
            </DashboardContentTitle>
            <DashboardContentSubTitle
               bgPosition={position}
               onMouseMove={handleMouseMove}
            >
               Chat with anyone, anytime
            </DashboardContentSubTitle>
         </DashboardContentWrapper>
      </DashboardContentContainer>
   )
}

export default DashboardContent
