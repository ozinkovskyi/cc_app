import useTrackTimeSpentOnPage from '../../hooks/Analitycs/useTrackTimeSpentOnPage'
import useAnalyticsPageView from '../../hooks/Analitycs/useAnalyticsPageView'
import { PageNames, SessionEvents } from '../../models/analitycs'
import { ScrollContainer } from '../../components/common/styles'
import { DashboardContainer, DashboardWrapper } from './styles'
import DashboardContent from './components/DashboardContent'
import DashboardFooter from './components/DashboardFooter'
import DashboardHeader from './components/DashboardHeader'
import Hero from './components/Hero'
import React from 'react'

const Dashboard: React.FC = () => {
   useAnalyticsPageView(PageNames.DASHBOARD)
   useTrackTimeSpentOnPage(SessionEvents.TIME_SPENT_ON_DASHBOARD_PAGE)

   return (
      <DashboardWrapper>
         <DashboardHeader />
         <ScrollContainer>
            <DashboardContainer>
               <Hero />
               <DashboardContent />
               <DashboardFooter />
            </DashboardContainer>
         </ScrollContainer>
      </DashboardWrapper>
   )
}

export default Dashboard
