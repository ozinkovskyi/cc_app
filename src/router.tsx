import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import routes from './models/router/routes'
import React from 'react'

const AppRouter: React.FC = () => {
   return (
      <Router>
         <Routes>
            {routes.map((route, index) =>
               route.exact ? (
                  <Route
                     key={index}
                     path={route.path}
                     element={<route.component />}
                  />
               ) : (
                  <Route
                     key={index}
                     path={route.path}
                     element={<route.component />}
                  />
               )
            )}
         </Routes>
      </Router>
   )
}

export default AppRouter
