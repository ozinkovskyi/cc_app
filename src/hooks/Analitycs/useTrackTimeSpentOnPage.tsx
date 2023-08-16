import { selectUser } from '../../store/slices/userSlice'
import Analytics from '../../services/analyticsService'
import { IUser } from '../../models/storeModels/IUser'
import { useLocation } from 'react-router-dom'
import { useAppSelector } from '../index'
import { useEffect, useRef } from 'react'
import mixpanel from 'mixpanel-browser'

const useTrackTimeSpentOnPage = (sessionEventName: any) => {
   const user = useAppSelector(selectUser) as IUser
   const location = useLocation()
   const enterTime = useRef<Date>(new Date())

   useEffect(() => {
      enterTime.current = new Date()

      const handleBeforeUnload = () => {
         const leaveTime = new Date()
         const timeSpent = leaveTime.getTime() - enterTime.current.getTime()
         Analytics.track(sessionEventName, {
            path_name: `${location.pathname}`,
            time_spent: timeSpent,
            ...(user
               ? {
                    user_id: user.id,
                    user_email: user.email,
                    user_activated: user.isActivated,
                 }
               : { user: null }),
         })
      }

      window.addEventListener('beforeunload', handleBeforeUnload)

      return () => {
         window.removeEventListener('beforeunload', handleBeforeUnload)
      }
   }, [user, sessionEventName])
}

export default useTrackTimeSpentOnPage
