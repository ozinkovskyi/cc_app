import DialogBox from '../../components/DialogBox/DialogBox'
import Sidebar from '../../components/Sidebar/Sidebar'
import { HomeProvider } from './HomeContext'
import { HomeContainer } from './styles'
import React from 'react'

const Home = () => {
   return (
      <HomeContainer>
         <HomeProvider>
            <Sidebar />
            <DialogBox />
         </HomeProvider>
      </HomeContainer>
   )
}

export default Home
