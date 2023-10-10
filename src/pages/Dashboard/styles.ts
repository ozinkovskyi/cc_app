import { device } from '../../theme'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const DashboardWrapper = styled(Box)`
   display: flex;
   flex-direction: column;
`
export const DashboardContainer = styled(Box)`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   box-sizing: border-box;
   height: 100%;
   width: 100%;
   background: ${({ theme }) => theme.palette.main.background};
   box-shadow: 0 20px 40px 0 rgba(49, 34, 46, 0.2);
   padding: 0 122px;
   position: relative;

   @media ${device.md.max} {
      padding: 20px 40px;
   }
   @media (max-width: 600px) {
      padding: 20px;
   }
`
