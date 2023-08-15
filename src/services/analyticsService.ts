import mixpanel from 'mixpanel-browser'

interface IdentifyParams {
   userId: string
}

interface TrackParams {
   [key: string]: any
}

interface PageParams {
   [key: string]: any
}

class Analytics {
   static identify({ userId }: IdentifyParams): void {
      mixpanel.identify(userId)
      // window.dataLayer.push({
      //    event: 'identify',
      //    userId: userId,
      // });
   }

   static track(trackName: string, params: TrackParams): void {
      mixpanel.track(trackName, params)
      // window.dataLayer.push({
      //    event: trackName,
      //    ...params,
      // });
   }

   static page(pageName: string): void {
      // window.dataLayer.push({
      //    event: 'page_view',
      //    pageName,
      //    ...params,
      // });
      mixpanel.track('page_viewed', {
         pageName,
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
