import { isAuthenticated } from '../../services/authService'
import React, { Suspense } from 'react'

const Dashboard = React.lazy(() => import('../Dashboard'))
const HomeComponent = React.lazy(() => import('./Home'))

const Home: React.FC = () => {
   const isAuth = isAuthenticated()

   const ComponentToRender = isAuth ? HomeComponent : Dashboard

   return (
      <Suspense fallback={<div>Loading...</div>}>
         <ComponentToRender />
      </Suspense>
   )
}

export default Home
