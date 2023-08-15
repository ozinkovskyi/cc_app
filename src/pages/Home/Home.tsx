import useAnalyticsPageView from '../../hooks/Analitycs/AnalitycsPageView'
import { isAuthenticated } from '../../services/authService'
import Conversation from '../../components/Conversation'
import SearchBar from '../../components/SearchBar'
import Sidebar from '../../components/Sidebar'
import { HomeProvider } from './HomeContext'
import { HomeContainer } from './styles'
import Dashboard from '../Dashboard'
import React from 'react'

const Home: React.FC = () => {
   const isAuth = isAuthenticated()
   useAnalyticsPageView()

   if (!isAuth) {
      return <Dashboard />
   }

   return (
      <HomeContainer>
         <HomeProvider>
            <Sidebar />
            <Conversation />
            <SearchBar />
         </HomeProvider>
      </HomeContainer>
   )
}

export default Home
