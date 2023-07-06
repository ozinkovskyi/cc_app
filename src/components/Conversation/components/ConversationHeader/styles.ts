import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const ConversationHeaderContainer = styled(Box)`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   width: 100%;
   display: flex;
   padding: 8px 24px;
   align-items: center;
   height: 56px;
   box-sizing: border-box;
   justify-content: space-between;
`
