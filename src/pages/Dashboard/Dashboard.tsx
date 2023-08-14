import DashboardContent from './components/DashboardContent'
import DashboardHeader from './components/DashboardHeader'
import DashboardBottom from './components/DashboardBottom'
import { DashboardContainer } from './styles'
import React from 'react'

const Dashboard: React.FC = () => {
   return (
      <DashboardContainer>
         <DashboardHeader />
         <DashboardContent />
         <DashboardBottom />
      </DashboardContainer>
   )
}

export default Dashboard
