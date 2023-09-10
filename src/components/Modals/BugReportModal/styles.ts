import { device } from '../../../theme'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const BugReportModalContainer = styled(Box)`
   cursor: default;
   border-radius: 16px;
   background-color: ${({ theme }) => theme.palette.modal.background};
   backdrop-filter: blur(7.5px);
   padding: 24px 16px;
   width: 560px;
   height: auto;
   box-sizing: border-box;
   display: flex;
   align-items: flex-start;
   flex-direction: column;
   position: relative;

   form {
      width: 100%;
   }
   @media ${device.sm.max} {
      width: 400px;
   }
   @media ${device.xs.max} {
      width: 280px;
   }
`
