import { Position } from '../../../pages/Dashboard/components/DashboardContent/DashboardContent'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const HeaderLogoContainer = styled(Box)<{ bgPosition: Position }>`
   cursor: pointer;
   font-family: Poppins, sans-serif;
   font-size: 24px;
   font-style: normal;
   height: 51px;
   font-weight: 700;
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

   span {
      font-size: 38px;
      vertical-align: -5px;
   }
`
