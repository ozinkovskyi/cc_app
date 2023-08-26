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

export const CloseIco = styled(Close)`
   fill: ${({ theme }) => theme.palette.white.primary};
`

export const CloseBtn = styled(IconButton)`
   position: absolute;
   left: calc(100% - 50px);
   top: 10px;
`
