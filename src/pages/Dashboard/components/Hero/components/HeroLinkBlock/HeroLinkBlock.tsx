import {
   DashboardIcoWrapper,
   HeroLinkContent,
   HeroLinkLabel,
   HeroLinkTitle,
   HeroLinkWrapper,
} from './styles'
import { ReactComponent as AndroidIco } from '../../../../../../assets/img/android.svg'
import { ReactComponent as AppleIco } from '../../../../../../assets/img/apple.svg'
import AnalyticsService from '../../../../../../services/analyticsService'
import { InteractionEvents } from '../../../../../../models/analitycs'
import DemoBtn from '../DemoBtn'
import React from 'react'

const HeroLinkBlock = () => {
   const handleIOSClick = () => {
      AnalyticsService.track(InteractionEvents.IOS_BTN_CLICKED, {})
      window.open('https://testflight.apple.com/join/59zsAWTf', '_blank')
   }
   const handleAndroidClick = () => {
      AnalyticsService.track(InteractionEvents.ANDROID_BTN_CLICKED, {})
   }

   return (
      <HeroLinkWrapper>
         <DemoBtn />
         <HeroLinkTitle variant="body1">
            Also available in beta testing
         </HeroLinkTitle>
         <HeroLinkContent>
            <DashboardIcoWrapper>
               <AppleIco />
               <HeroLinkLabel variant="body1" onClick={handleIOSClick}>
                  IOS
               </HeroLinkLabel>
            </DashboardIcoWrapper>
         </HeroLinkContent>
      </HeroLinkWrapper>
   )
}

export default HeroLinkBlock
