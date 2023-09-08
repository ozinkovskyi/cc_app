import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const ConversationWrapper = styled(Box)<{ hidden: boolean }>`
   background-color: ${({ theme }) => theme.palette.black.primary};
   width: 100%;
   justify-content: center;
   box-sizing: border-box;
   position: relative;
   overflow: hidden;
   display: ${({ hidden }) => (hidden ? 'none' : 'block')};
`
