import useTrackTimeSpentOnPage from '../../hooks/Analitycs/useTrackTimeSpentOnPage'
import useAnalyticsPageView from '../../hooks/Analitycs/useAnalyticsPageView'
import { PageNames, SessionEvents } from '../../models/analitycs'
import Conversation from '../../components/Conversation'
import SearchBar from '../../components/SearchBar'
import Settings from '../../components/Settings'
import Sidebar from '../../components/Sidebar'
import { HomeProvider } from './HomeContext'
import { HomeContainer } from './styles'
import React from 'react'

const HomeComponent = () => {
   useAnalyticsPageView(PageNames.HOME)
   useTrackTimeSpentOnPage(SessionEvents.TIME_SPENT_ON_HOME_PAGE)

   return (
      <HomeProvider>
         <HomeContainer>
            <Sidebar />
            <Conversation />
            <SearchBar />
         </HomeContainer>
      </HomeProvider>
   )
}

export default HomeComponent
