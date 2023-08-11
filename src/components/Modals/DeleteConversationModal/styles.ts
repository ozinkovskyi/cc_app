import { ReactComponent as Close } from '@material-design-icons/svg/filled/close.svg'
import { Box, Button, IconButton, Typography } from '@mui/material'
import { device } from '../../../theme'
import { styled } from '@mui/system'

export const DeleteConversationModalContainer = styled(Box)`
   cursor: default;
   background: ${({ theme }) => theme.palette.modal.background};
   backdrop-filter: blur(7.5px);
   padding: 32px 24px;
   width: 400px;
   border-radius: 16px;
   height: auto;
   box-sizing: border-box;
   display: flex;
   justify-content: center;
   flex-direction: column;
   position: relative;

   @media ${device.sm.max} {
      width: 260px;
   }
`

export const DeleteConversation = styled(Button)`
   width: 130px;
   border-radius: 16px;
   &:hover {
      background: ${({ theme }) => theme.palette.modal.hover};
   }
   height: 41px;
`
export const CancelConversation = styled(Button)`
   width: 130px;
   border-radius: 16px;
   height: 41px;
`

export const DeleteConversationBtnWrapper = styled(Box)`
   margin: 40px 0 0 0;
   width: 100%;
   display: flex;
   align-items: center;
   justify-content: flex-end;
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

export const DeleteConversationText = styled(Typography)`
   color: ${({ theme }) => theme.palette.red.primary};
`
