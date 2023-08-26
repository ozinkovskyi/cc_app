import { styled } from '@mui/system'
import { Box } from '@mui/material'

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
   justify-content: flex-end;
`
