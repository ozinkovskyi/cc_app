import { Box, Button } from '@mui/material'
import { styled } from '@mui/system'
import { device } from '../../theme'

export const SidebarContainer = styled(Box)`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   padding: 8px;
   display: flex;
   flex-direction: column;
   width: 430px;
   box-sizing: border-box;
   @media ${device.sm} {
      display: none;
   }
`

export const AddBtn = styled(Button)`
   background: ${({ theme }) => theme.palette.transparent};
   border: 1px solid ${({ theme }) => theme.palette.border};
`
