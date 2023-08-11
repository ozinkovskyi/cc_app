import { ReactComponent as Close } from '@material-design-icons/svg/filled/close.svg'
import { Box, Button, IconButton, Input } from '@mui/material'
import { device } from '../../../theme'
import { styled } from '@mui/system'

export const ConversationModalContainer = styled(Box)`
   cursor: default;
   border-radius: 16px;
   background-color: ${({ theme }) => theme.palette.modal.background};
   backdrop-filter: blur(7.5px);
   padding: 32px 24px;
   width: 560px;
   height: auto;
   box-sizing: border-box;
   display: flex;
   align-items: flex-start;
   flex-direction: column;
   position: relative;

   @media ${device.sm.max} {
      width: 400px;
   }
   @media ${device.xs.max} {
      width: 280px;
   }
`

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
