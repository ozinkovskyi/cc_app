import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const ModalLine = styled(Box)`
   box-sizing: border-box;
   display: flex;
   width: 100%;
   height: 2px;
   margin: 24px 0;
   background: ${({ theme }) => theme.palette.line};
`
