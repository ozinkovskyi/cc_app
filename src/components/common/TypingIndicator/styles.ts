import { TypeIndicator } from './index'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const TypingIndicatorContainer = styled(Box)<{ type: TypeIndicator }>`
   background-color: ${({ theme, type }) => {
      if (type === 'variant1') {
         return theme.palette.gray.secondary
      } else if (type === 'variant2') {
         return theme.palette.transparent
      }
   }};
   display: inline-flex;
   width: 56px;
   height: ${({ type }) => {
      if (type === 'variant1') {
         return '33px'
      } else if (type === 'variant2') {
         return 'auto'
      }
   }};
   margin: ${({ type }) => {
      if (type === 'variant1') {
         return '8px 0'
      } else if (type === 'variant2') {
         return '0'
      }
   }};
   padding: 6px 8px;
   justify-content: center;
   align-items: center;
   box-sizing: border-box;
   border-radius: 16px;
   flex-shrink: 0;
`
