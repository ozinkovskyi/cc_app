import { TypeIndicator } from './index'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const TypingIndicatorContainer = styled(Box)<{ type: TypeIndicator }>`
   background-color: ${({ theme, type }) => {
      if (type === 'variant1') {
         return theme.palette.purple.primary
      } else if (type === 'variant2') {
         return theme.palette.transparent
      }
   }};
   display: inline-flex;
   width: 56px;
   justify-content: flex-start;
   align-items: center;
   box-sizing: border-box;
   border-radius: 16px;
`
