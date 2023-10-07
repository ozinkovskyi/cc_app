import { device } from '../../../../theme'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const DashboardContentContainer = styled(Box)`
   padding: 0 122px;
   width: inherit;
   height: inherit;
   display: flex;
   justify-content: center;
   box-sizing: border-box;
   align-items: center;
   overflow: auto;

   @media ${device.md.max} {
      padding: 0 40px;
   }
   @media (max-width: 600px) {
      padding: 0 20px;
   }
`
