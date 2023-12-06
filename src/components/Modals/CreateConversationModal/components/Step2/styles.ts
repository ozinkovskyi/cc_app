import { Box, Typography } from '@mui/material'
import { device } from '../../../../../theme'
import { styled } from '@mui/system'

export const ConversationOptionsTitle = styled(Typography)`
   margin: 0 0 24px 0;
`

export const ConversationOptionsWrapper = styled(Box)`
   max-height: 180px;
   overflow: auto;
   box-sizing: border-box;
   padding: 0 2px 0 0;

   ::-webkit-scrollbar {
      width: 6px;
   }

   ::-webkit-scrollbar-thumb {
      background-color: rgba(0, 0, 0, 0);
   }

   &:hover::-webkit-scrollbar-thumb {
      background-color: rgba(128, 128, 128, 0.3);
      border-radius: 6px;
   }

   ::-webkit-scrollbar-track {
      background-color: transparent;
   }
`

export const ConversationCreateBtnWrapper = styled(Box)`
   margin: 32px 0 0 0;
   width: 100%;
   display: flex;
   justify-content: space-between;
   align-items: center;

   @media ${device.xs.max} {
      flex-direction: column;
      align-items: flex-start;
   }
`

export const ConversationFooterContainer = styled(Box)`
   margin: 12px 0 0 0;
   display: flex;
   justify-content: space-between;
`
export const ConversationErrorWrapper = styled(Box)<{ error: boolean }>`
   visibility: ${({ error }) => (error ? 'visible' : 'hidden')};
   display: flex;
   p {
      color: ${({ theme }) => theme.palette.red.primary};
      font-size: 12px;
   }
`

export const ConversationLinkContainer = styled(Box)`
   display: flex;
   flex-direction: column;
   p {
      text-align: end;
      cursor: pointer;
      color: ${({ theme }) => theme.palette.white.secondary};
      &:hover {
         color: ${({ theme }) => theme.palette.white.primary};
      }
   }

   @media ${device.xs.max} {
      margin: -24px 0 32px 0;
      p {
         color: ${({ theme }) => theme.palette.white.primary};
      }
   }
`
