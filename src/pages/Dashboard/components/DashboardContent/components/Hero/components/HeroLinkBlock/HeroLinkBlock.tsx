import { ReactComponent as AndroidIco } from '../../../../../../../../assets/img/android.svg'
import { ReactComponent as AppleIco } from '../../../../../../../../assets/img/apple.svg'
import AnalyticsService from '../../../../../../../../services/analyticsService'
import { DashboardIcoWrapper, HeroLinkContent, HeroLinkWrapper } from './styles'
import { InteractionEvents } from '../../../../../../../../models/analitycs'
import { Typography } from '@mui/material'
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
         <Typography variant="h4">Also available on</Typography>
         <HeroLinkContent>
            <DashboardIcoWrapper>
               <AppleIco />
               <Typography variant="h3" onClick={handleIOSClick}>
                  IOS
               </Typography>
            </DashboardIcoWrapper>
            <DashboardIcoWrapper>
               <AndroidIco />
               <Typography variant="h3" onClick={handleAndroidClick}>
                  Android
               </Typography>
            </DashboardIcoWrapper>
         </HeroLinkContent>
      </HeroLinkWrapper>
   )
}

export default HeroLinkBlock
