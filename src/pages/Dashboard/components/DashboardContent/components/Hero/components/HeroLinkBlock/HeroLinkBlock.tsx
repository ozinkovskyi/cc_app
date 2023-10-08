import {
   DashboardIcoWrapper,
   HeroLinkContent,
   HeroLinkLabel,
   HeroLinkTitle,
   HeroLinkWrapper,
} from './styles'
import { ReactComponent as AndroidIco } from '../../../../../../../../assets/img/android.svg'
import { ReactComponent as AppleIco } from '../../../../../../../../assets/img/apple.svg'
import AnalyticsService from '../../../../../../../../services/analyticsService'
import { InteractionEvents } from '../../../../../../../../models/analitycs'
import React from 'react'

const HeroLinkBlock = () => {
   const handleIOSClick = () => {
      AnalyticsService.track(InteractionEvents.IOS_BTN_CLICKED, {})
   }
   const handleAndroidClick = () => {
      AnalyticsService.track(InteractionEvents.ANDROID_BTN_CLICKED, {})
   }

   return (
      <HeroLinkWrapper>
         <HeroLinkTitle variant="h4">Also available on</HeroLinkTitle>
         <HeroLinkContent>
            <DashboardIcoWrapper>
               <AppleIco />
               <HeroLinkLabel variant="h3" onClick={handleIOSClick}>
                  IOS
               </HeroLinkLabel>
            </DashboardIcoWrapper>
            <DashboardIcoWrapper>
               <AndroidIco />
               <HeroLinkLabel variant="h3" onClick={handleAndroidClick}>
                  Android
               </HeroLinkLabel>
            </DashboardIcoWrapper>
         </HeroLinkContent>
      </HeroLinkWrapper>
   )
}

export default HeroLinkBlock
