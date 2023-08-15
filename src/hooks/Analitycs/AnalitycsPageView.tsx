import AnalyticsService from '../../services/analyticsService'
import { useLocation } from 'react-router-dom'
import { useEffect } from 'react'

const useAnalyticsPageView = () => {
   const location = useLocation()

   useEffect(() => {
      AnalyticsService.page(`${location.pathname}`)
   }, [])
}

export default useAnalyticsPageView
