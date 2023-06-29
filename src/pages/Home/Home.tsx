import Conversation from '../../components/Conversation/Conversation'
import Unauthorized from '../../components/Unauthorized/Unauthorized'
import { checkAuthUser } from '../../store/slices/userSlice'
import { isAuthenticated } from '../../services/authService'
import Sidebar from '../../components/Sidebar/Sidebar'
import { HomeProvider } from './HomeContext'
import { useAppDispatch } from '../../hooks'
import { HomeContainer } from './styles'
import React, { useEffect } from 'react'

const Home: React.FC = React.memo(() => {
   const isAuth = isAuthenticated()
   const dispatch = useAppDispatch()
   useEffect(() => {
      if (isAuth) {
         dispatch(checkAuthUser())
      }
   }, [])

   if (!isAuth) {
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
