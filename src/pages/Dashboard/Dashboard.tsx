import {
   DashboardContainer,
   DashboardScrollContainer,
   DashboardWrapper,
} from './styles'
import useTrackTimeSpentOnPage from '../../hooks/Analitycs/useTrackTimeSpentOnPage'
import useAnalyticsPageView from '../../hooks/Analitycs/useAnalyticsPageView'
import { PageNames, SessionEvents } from '../../models/analitycs'
import DashboardContent from './components/DashboardContent'
import DashboardHeader from './components/DashboardHeader'
import Hero from './components/Hero'
import React, { lazy } from 'react'
const DashboardFooter = lazy(() => import('./components/DashboardFooter'))

const Dashboard: React.FC = React.memo(() => {
   useAnalyticsPageView(PageNames.DASHBOARD)
   useTrackTimeSpentOnPage(SessionEvents.TIME_SPENT_ON_DASHBOARD_PAGE)

   return (
      <DashboardWrapper>
         <DashboardHeader />
         <DashboardScrollContainer>
            <DashboardContainer>
               <Hero />
               <DashboardContent />
               <DashboardFooter />
            </DashboardContainer>
         </DashboardScrollContainer>
      </DashboardWrapper>
   )
})

export default Dashboard
