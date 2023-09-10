import { device } from '../../../../../theme'
import { Box, Button } from '@mui/material'
import { styled } from '@mui/system'

export const BugReportInputWrapper = styled(Box)`
   margin: 12px 0 0 0;
   width: 100%;
   display: flex;
   flex-direction: column;
   align-items: center;
   gap: 8px;
   box-sizing: border-box;
   z-index: 100;
   @media ${device.xs.max} {
      flex-direction: column;
   }
`

export const BugReportBtnWrapper = styled(Box)`
   display: flex;
   width: 100%;
   justify-content: flex-end;
`

export const BugReportBtn = styled(Button)`
   width: 150px;
   height: 40px;
   border-radius: 16px;
   background-color: ${({ theme }) => theme.palette.purple.primary};
   color: ${({ theme }) => theme.palette.white.primary};

   &:disabled {
      background-color: ${({ theme }) => theme.palette.grey[400]};
      color: ${({ theme }) => theme.palette.grey[500]};
      cursor: not-allowed;
   }

   @media ${device.xs.max} {
      width: 100%;
   }
`
