import Unauthorized from '../../components/Unauthorized/Unauthorized'
import { checkAuthUser } from '../../store/slices/userSlice'
import { isAuthenticated } from '../../services/authService'
import Index from '../../components/Conversation'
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
            <Index />
         </HomeProvider>
      </HomeContainer>
   )
})

export default Home
