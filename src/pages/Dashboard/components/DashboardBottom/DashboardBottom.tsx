import {
   DashboardBottomContent,
   DashboardBottomWrapper,
   DashboardIcoWrapper,
} from './styles'
import { ReactComponent as AndroidIco } from '../../../../assets/img/android.svg'
import { ReactComponent as AppleIco } from '../../../../assets/img/apple.svg'
import { Typography } from '@mui/material'
import React from 'react'

const DashboardBottom = () => {
   return (
      <DashboardBottomWrapper>
         <Typography variant="h4">Also available on</Typography>
         <DashboardBottomContent>
            <DashboardIcoWrapper>
               <AndroidIco /> <Typography variant="h3">Android</Typography>
            </DashboardIcoWrapper>
            <DashboardIcoWrapper>
               <AppleIco /> <Typography variant="h3">IOS</Typography>
            </DashboardIcoWrapper>
         </DashboardBottomContent>
      </DashboardBottomWrapper>
   )
}

export default DashboardBottom
