import Unauthorized from '../../components/Unauthorized/Unauthorized'
import { isAuthenticated } from '../../services/authService'
import Conversation from '../../components/Conversation'
import SearchBar from '../../components/SearchBar'
import Sidebar from '../../components/Sidebar'
import { HomeProvider } from './HomeContext'
import { HomeContainer } from './styles'
import React from 'react'

const Home: React.FC = React.memo(() => {
   const isAuth = isAuthenticated()

   if (!isAuth) {
      return <Unauthorized />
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
})

export default Home
