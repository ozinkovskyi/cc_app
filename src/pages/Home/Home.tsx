import DialogBox from '../../components/DialogBox/DialogBox'
import Sidebar from '../../components/Sidebar/Sidebar'
import SignUp from '../../components/SignUp/SignUp'
import { HomeProvider } from './HomeContext'
import { HomeContainer } from './styles'
import React from 'react'

const Home = () => {
   const auth = false

   return (
      <HomeContainer>
         <HomeProvider>
            {auth ? (
               <>
                  <Sidebar />
                  <DialogBox />
               </>
            ) : (
               <SignUp />
            )}
         </HomeProvider>
      </HomeContainer>
   )
}

export default Home
