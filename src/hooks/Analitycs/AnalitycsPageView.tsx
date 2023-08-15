import AnalyticsService from '../../services/analyticsService'
import { isAuthenticated } from '../../services/authService'
import { useLocation } from 'react-router-dom'
import { useEffect } from 'react'

const useAnalyticsPageView = () => {
   const location = useLocation()
   const isAuth = isAuthenticated()

   useEffect(() => {
      AnalyticsService.page(`${location.pathname}`, {
         isAuth: isAuth ? 'yes' : 'no',
      })
   }, [])
}

export default useAnalyticsPageView
