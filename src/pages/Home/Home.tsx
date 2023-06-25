import Conversation from '../../components/Conversation/Conversation'
import Unauthorized from '../../components/Unauthorized/Unauthorized'
import Sidebar from '../../components/Sidebar/Sidebar'
import { HomeProvider } from './HomeContext'
import { HomeContainer } from './styles'
import React from 'react'

const Home: React.FC = () => {
   return (
      <HomeContainer>
         <HomeProvider>
            {/*<Sidebar />*/}
            {/*<Conversation />*/}
            <Unauthorized />
         </HomeProvider>
      </HomeContainer>
   )
}

export default Home
