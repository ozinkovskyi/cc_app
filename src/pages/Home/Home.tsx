import Conversation from '../../components/Conversation/Conversation'
import Unauthorized from '../../components/Unauthorized/Unauthorized'
import { isAuthenticated } from '../../services/authService'
import Sidebar from '../../components/Sidebar/Sidebar'
import { HomeProvider } from './HomeContext'
import { HomeContainer } from './styles'
import React from 'react'

const Home: React.FC = React.memo(() => {
   //TODO:: create authentication
   const auth = isAuthenticated()
   console.log(auth, 'auth')
   if (!auth) {
      return <Unauthorized />
   }
   return (
      <HomeContainer>
         <HomeProvider>
            <Sidebar />
            <Conversation />
         </HomeProvider>
      </HomeContainer>
   )
})

export default Home
