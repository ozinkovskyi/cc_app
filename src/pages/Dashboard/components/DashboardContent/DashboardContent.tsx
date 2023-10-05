import { DashboardContentContainer } from './styles'

import Hero from './components/Hero'
import React from 'react'

const DashboardContent: React.FC = () => {
   return (
      <DashboardContentContainer>
         <Hero />
      </DashboardContentContainer>
   )
}

export default DashboardContent
