import useTrackTimeSpentOnPage from '../../hooks/Analitycs/useTrackTimeSpentOnPage'
import useAnalyticsPageView from '../../hooks/Analitycs/useAnalyticsPageView'
import { PageNames, SessionEvents } from '../../models/analitycs'
import { fetchProfile } from '../../store/slices/profileSlice'
import Conversation from '../../components/Conversation'
import SearchBar from '../../components/SearchBar'
import Sidebar from '../../components/Sidebar'
import { HomeProvider } from './HomeContext'
import { useAppDispatch } from '../../hooks'
import { HomeContainer } from './styles'
import React, { useEffect } from 'react'

const HomeComponent = () => {
   const dispatch = useAppDispatch()
   useAnalyticsPageView(PageNames.HOME)
   useTrackTimeSpentOnPage(SessionEvents.TIME_SPENT_ON_HOME_PAGE)

   useEffect(() => {
      dispatch(fetchProfile())
   }, [dispatch, fetchProfile])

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
