import { ReactComponent as Close } from '@material-design-icons/svg/filled/close.svg'
import { Box, Button, IconButton } from '@mui/material'
import { device } from '../../../theme'
import { styled } from '@mui/system'

export const DeleteConversationModalContainer = styled(Box)`
   border-radius: 16px;
   background-color: ${({ theme }) => theme.palette.black.secondary};
   padding: 24px;
   width: 420px;
   height: 200px;
   box-sizing: border-box;
   display: flex;
   align-items: center;
   justify-content: center;
   flex-direction: column;
   position: relative;

   @media ${device.sm.max} {
      width: 260px;
   }
`

export const DeleteConversation = styled(Button)`
   width: 150px;
`

export const DeleteConversationBtnWrapper = styled(Box)`
   margin: 48px 0 0 0;
   width: 100%;
   display: flex;
   align-items: center;
   justify-content: center;
   gap: 8px;
   box-sizing: border-box;
`

export const CloseIco = styled(Close)`
   fill: ${({ theme }) => theme.palette.white.primary};
`

export const CloseBtn = styled(IconButton)`
   position: absolute;
   left: calc(100% - 50px);
   top: 10px;
`
