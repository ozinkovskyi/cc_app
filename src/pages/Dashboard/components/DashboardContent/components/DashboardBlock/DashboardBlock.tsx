import {
   DashboardBlockContainer,
   DashboardBlockSubTitle,
   DashboardBlockTitle,
} from './styles'
import React from 'react'

interface Props {
   title: string
   subtitle?: string
   child?: any
}
const DashboardBlock: React.FC<Props> = ({ title, subtitle, child }) => {
   return (
      <DashboardBlockContainer>
         <DashboardBlockTitle>{title}</DashboardBlockTitle>
         <DashboardBlockSubTitle>{subtitle}</DashboardBlockSubTitle>
         {child}
      </DashboardBlockContainer>
   )
}

export default DashboardBlock
