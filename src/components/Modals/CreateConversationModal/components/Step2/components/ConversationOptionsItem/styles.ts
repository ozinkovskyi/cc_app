import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const ConversationOptionsItemContainer = styled(Box)<{
   selected: boolean
}>`
   box-sizing: border-box;
   display: flex;
   flex-direction: column;
   background-color: ${({ theme, selected }) =>
      selected ? theme.palette.gray.secondary : theme.palette.black.secondary};
   border-radius: 16px;
   padding: 10px 12px;
   width: 100%;
   cursor: pointer;
   &:hover {
      background-color: ${({ theme }) => theme.palette.gray.primary};
   }
   margin: 4px 0;
`
