import Conversation from '../../components/Conversation/Conversation'
import Sidebar from '../../components/Sidebar/Sidebar'
import { HomeProvider } from './HomeContext'
import { HomeContainer } from './styles'
import React from 'react'

const Home: React.FC = () => {
   return (
      <HomeContainer>
         <HomeProvider>
            <Sidebar />
            <Conversation />
         </HomeProvider>
      </HomeContainer>
   )
}

export default Home
