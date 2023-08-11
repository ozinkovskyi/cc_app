import { ReactComponent as Close } from '@material-design-icons/svg/filled/close.svg'
import { Box, Button, IconButton, Typography } from '@mui/material'
import { device } from '../../../theme'
import { styled } from '@mui/system'

export const DeleteMessageModalContainer = styled(Box)`
   cursor: default;
   border-radius: 16px;
   background: ${({ theme }) => theme.palette.modal.background};
   backdrop-filter: blur(7.5px);
   padding: 32px 24px;
   width: 400px;
   height: auto;
   box-sizing: border-box;
   display: flex;
   justify-content: flex-start;
   flex-direction: column;
   position: relative;

   @media ${device.sm.max} {
      width: 260px;
   }
`

export const DeleteMessageBtn = styled(Button)`
   width: 130px;
   border-radius: 16px;
   &:hover {
      background: ${({ theme }) => theme.palette.modal.hover};
   }
   height: 41px;
`
export const DeleteMessageText = styled(Typography)`
  color: ${({ theme }) => theme.palette.red.primary};
}
`

export const CancelMessageBtn = styled(Button)`
   width: 130px;
   border-radius: 16px;
   height: 41px;
`

export const DeleteMessageBtnWrapper = styled(Box)`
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
