import { device } from '../../../../../../theme'
import { Box, Typography } from '@mui/material'
import { styled } from '@mui/system'

export const DashboardBlockContainer = styled(Box)`
   box-sizing: border-box;
   margin: 160px 0 0 0;
   padding: 80px 0 0 0;
   display: flex;
   flex-direction: column;
   width: 100%;
`

export const DashboardBlockTitle = styled(Typography)`
   text-align: center;
   font-size: 68px;
   font-weight: 800;
   line-height: 120%; /* 81.6px */
   letter-spacing: -1.36px;
   margin: 0 0 24px 0;
   z-index: 2;

   @media ${device.md.max} {
      font-size: 46px;
   }
`

export const DashboardBlockSubTitleWrapper = styled(Box)`
   display: flex;
   width: 100%;
   box-sizing: border-box;
   justify-content: center;
   align-items: center;
   padding: 0 200px;
   z-index: 2;

   @media ${device.lg.max} {
      padding: 0 100px;
   }
   @media ${device.md.max} {
      padding: 0 70px;
   }
   @media (max-width: 600px) {
      padding: 0;
   }
`

export const DashboardBlockSubTitle = styled(Typography)`
   text-align: center;
   font-size: 20px;
   font-style: normal;
   font-weight: 700;
   line-height: 150%;
   @media ${device.md.max} {
      font-size: 16px;
   }
`
