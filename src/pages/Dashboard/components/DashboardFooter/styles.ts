import { device } from '../../../../theme'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const DashboardFooterContainer = styled(Box)`
   display: flex;
   height: auto;
   box-sizing: border-box;
   background: ${({ theme }) => theme.palette.black.primary};
   width: calc(100% + 244px);
   margin-left: -122px;
   top: 100%;
   padding: 100px 122px;
   justify-content: space-between;

   @media ${device.md.max} {
      width: calc(100% + 80px);
      margin-left: -40px;
      padding: 100px 40px;
   }
   @media (max-width: 600px) {
      width: calc(100% + 40px);
      margin-left: -20px;
      padding: 60px 20px;

      flex-direction: column;
   }
`
