import { device } from '../../theme'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const DashboardWrapper = styled(Box)`
   display: flex;
   flex-direction: column;
   overflow: hidden;
`
export const DashboardContainer = styled(Box)`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   box-sizing: border-box;
   height: 100%;
   width: 100%;
   background: ${({ theme }) => theme.palette.main.background};
   box-shadow: 0 20px 40px 0 rgba(49, 34, 46, 0.2);
   padding: 0 122px;
   overflow-y: auto;
   overflow-x: hidden;

   @media ${device.md.max} {
      padding: 0 40px;
   }
   @media (max-width: 600px) {
      padding: 0 20px;
   }
`

export const DashboardScrollContainer = styled(Box)`
   height: 100%;
   box-sizing: border-box;

   ::-webkit-scrollbar {
      width: 6px;
      padding: 0;
      margin: 0;
   }
   ::-webkit-scrollbar-thumb {
      background-color: rgba(0, 0, 0, 0);
   }
   &:hover::-webkit-scrollbar-thumb {
      background-color: rgba(128, 128, 128, 0.3);
      border-radius: 6px;
   }
`
