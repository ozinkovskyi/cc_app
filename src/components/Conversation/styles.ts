import { ReactComponent as Send } from '@material-design-icons/svg/filled/send.svg'
import { Box, Input } from '@mui/material'
import { styled } from '@mui/system'

export const ConversationWrapper = styled(Box)`
   background-color: ${({ theme }) => theme.palette.black.primary};
   width: 100%;
   display: flex;
   flex-direction: column;
   align-items: center;
   position: relative;
   box-sizing: border-box;
`

export const DialogInput = styled(Input)`
   background-color: ${({ theme }) => theme.palette.gray.secondary};
   width: 768px;
   height: 50px;
   border-radius: 6px;
   border: 1px solid ${({ theme }) => theme.palette.border};
   padding: 16px;
   position: absolute;
   top: calc(100% - 80px);
`

export const SendBtn = styled(Send)`
   fill: ${({ theme }) => theme.palette.white.primary};
   cursor: pointer;
   position: absolute;
   top: calc(100% - 68px);
   right: 250px;
   z-index: 2;
`

export const ConversationContainer = styled(Box)`
   width: 100%;
   height: calc(100% - 100px);
   overflow: auto;
   border: 1px solid red;
`
