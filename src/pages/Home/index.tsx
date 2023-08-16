import { isAuthenticated } from '../../services/authService'
import Dashboard from '../Dashboard'
import HomeComponent from './Home'
import React from 'react'

const Home: React.FC = () => {
   const isAuth = isAuthenticated()

   if (!isAuth) {
      return <Dashboard />
   }

   return <HomeComponent />
}

export default Home
