import { ReactComponent as Send } from '@material-design-icons/svg/filled/send.svg'
import { Box, Input } from '@mui/material'
import { styled } from '@mui/system'

export const ConversationWrapper = styled(Box)`
   background-color: ${({ theme }) => theme.palette.black.primary};
   width: 100%;
   display: flex;
   flex-direction: column;
   align-items: center;
   justify-content: center;
   position: relative;
   box-sizing: border-box;
`

export const ConversationInput = styled(Input)`
   background-color: ${({ theme }) => theme.palette.gray.secondary};
   width: inherit;
   height: 60px;
   border-radius: 16px;
   padding: 16px 22px;
   position: absolute;
   top: calc(100% - 80px);
`

export const SendBtn = styled(Send)<{ isShow: boolean }>`
   fill: ${({ theme }) => theme.palette.white.primary};
   cursor: pointer;
   position: absolute;
   top: calc(100% - 63px);
   right: 120px;
   z-index: 2;
   display: ${({ isShow }) => (isShow ? 'block' : 'none')};

   &:hover {
      fill: ${({ theme }) => theme.palette.white.primary};
   }
`

export const ConversationContainer = styled(Box)`
   margin: 24px 0 0 0;
   display: flex;
   flex-direction: column;
   width: calc(100% - 200px);
   height: 100%;
   overflow: auto;
   box-sizing: border-box;
`
