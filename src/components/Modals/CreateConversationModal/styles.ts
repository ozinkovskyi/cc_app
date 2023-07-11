import { ReactComponent as Close } from '@material-design-icons/svg/filled/close.svg'
import { Box, Button, IconButton, Input } from '@mui/material'
import { device } from '../../../theme'
import { styled } from '@mui/system'

export const ConversationModalContainer = styled(Box)`
   border-radius: 16px;
   background-color: ${({ theme }) => theme.palette.black.secondary};
   padding: 24px;
   width: 600px;
   height: 400px;
   box-sizing: border-box;
   display: flex;
   align-items: center;
   flex-direction: column;
   position: relative;

   @media ${device.sm.max} {
      width: 400px;
      height: 300px;
   }
   @media ${device.xs.max} {
      width: 280px;
      height: 300px;
   }
`

export const ConversationInputWrapper = styled(Box)`
   margin: 48px 0 0 0;
   width: 100%;
   display: flex;
   align-items: center;
   gap: 8px;
   box-sizing: border-box;

   @media ${device.xs.max} {
      flex-direction: column;
   }
`

export const ConversationModalInput = styled(Input)`
   background-color: ${({ theme }) => theme.palette.gray.primary};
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
   background-color: ${({ theme }) => theme.palette.black.primary};
   color: ${({ theme }) => theme.palette.white.primary};

   @media ${device.xs.max} {
      width: 100%;
   }
`

export const CloseIco = styled(Close)`
   fill: ${({ theme }) => theme.palette.white.primary};
`

export const CloseBtn = styled(IconButton)`
   position: absolute;
   left: calc(100% - 50px);
   top: 10px;
`
