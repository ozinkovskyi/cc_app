import useTrackTimeSpentOnPage from '../../hooks/Analitycs/useTrackTimeSpentOnPage'
import useAnalyticsPageView from '../../hooks/Analitycs/useAnalyticsPageView'
import { PageNames, SessionEvents } from '../../models/analitycs'
import DashboardContent from './components/DashboardContent'
import DashboardHeader from './components/DashboardHeader'
import DashboardBottom from './components/DashboardBottom'
import { DashboardContainer } from './styles'
import React from 'react'

const Dashboard: React.FC = () => {
   useAnalyticsPageView(PageNames.DASHBOARD)
   useTrackTimeSpentOnPage(SessionEvents.TIME_SPENT_ON_DASHBOARD_PAGE)

   return (
      <DashboardContainer>
         <DashboardHeader />
         <DashboardContent />
         <DashboardBottom />
      </DashboardContainer>
   )
}

export default Dashboard
