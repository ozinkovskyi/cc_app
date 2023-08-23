import { styled } from '@mui/system'
import { Box } from '@mui/material'

import { Position } from './DashboardContent'

export const DashboardContentContainer = styled(Box)`
   width: inherit;
   height: inherit;
   display: flex;
   justify-content: center;
   box-sizing: border-box;
   align-items: center;
`

export const DashboardContentWrapper = styled(Box)`
   display: flex;
   flex-direction: column;
   align-items: center;
   justify-content: center;
`
export const DashboardContentTitle = styled(Box)`
   color: #fff;
   font-family: Poppins, sans-serif;
   font-size: 170px;
   font-weight: 700;
   line-height: 120%;
   cursor: default;
   align-items: center;
   span {
      font-size: 270px;
      vertical-align: -34px;
   }
`

export const DashboardContentSubTitle = styled(Box)<{ bgPosition: Position }>`
   cursor: default;
   font-family: Manrope, sans-serif;
   font-size: 32px;
   font-style: normal;
   font-weight: 500;
   line-height: 120%;
   background: radial-gradient(
         circle at ${({ bgPosition }) => `${bgPosition.x}% ${bgPosition.y}%`},
         white,
         transparent
      ),
      linear-gradient(
         88deg,
         rgba(53, 52, 52, 1) 0%,
         rgba(67, 67, 67, 0.98) 17.19%,
         #696969 39.06%,
         #888 64.58%,
         #e4e2e2 98.44%
      );
   background-clip: text;
   -webkit-background-clip: text;
   -webkit-text-fill-color: transparent;
`

export const DashboardContentBottom = styled(Box)`
   cursor: default;
   display: flex;
   flex-direction: column;
`
