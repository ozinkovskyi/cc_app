import { NavigationEvents } from '../models/analitycs'
import mixpanel from 'mixpanel-browser'

interface IdentifyParams {
   userId: string
}

class Analytics {
   static identify({ userId }: IdentifyParams): void {
      mixpanel.identify(userId)
      // window.dataLayer.push({
      //    event: 'identify',
      //    userId: userId,
      // });
   }

   static track(trackName: string, params: any): void {
      mixpanel.track(trackName, params)
      // window.dataLayer.push({
      //    event: trackName,
      //    ...params,
      // });
   }

   static page(pageName: string, ...params: any): void {
      // window.dataLayer.push({
      //    event: 'page_view',
      //    pageName,
      //    ...params,
      // });
      mixpanel.track(NavigationEvents.PAGE_VIEWED, {
         pageName,
         ...params,
      })
   }

   static reset(): void {
      mixpanel.reset()
      // window.dataLayer.push({
      //    event: 'reset',
      // });
   }
}

export default Analytics
