import { Box, Button, Input } from '@mui/material'
import { device } from '../../../../../theme'
import { styled } from '@mui/system'

export const ConversationInputWrapper = styled(Box)`
   margin: 48px 0 0 0;
   width: 100%;
   display: flex;
   align-items: center;
   gap: 8px;
   box-sizing: border-box;
   z-index: 100;
   @media ${device.xs.max} {
      flex-direction: column;
   }
`

export const ConversationModalInput = styled(Input)`
   border: 2px solid ${({ theme }) => theme.palette.border};
   backdrop-filter: blur(0px);
   display: flex;
   width: 100%;
   padding: 11px 16px;
   flex-direction: row;
   align-items: center;
   gap: 10px;
   border-radius: 16px;
   height: 40px;
`

export const ConversationCreateBtn = styled(Button)`
   width: 150px;
   height: 40px;
   border-radius: 16px;
   background-color: ${({ theme }) => theme.palette.blue.primary};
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
