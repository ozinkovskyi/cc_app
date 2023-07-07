import { Box, Button } from '@mui/material'
import { styled } from '@mui/system'
import { device } from '../../theme'

export const SidebarContainer = styled(Box)<{ hidden: boolean }>`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   padding: 8px;
   flex-direction: column;
   width: 430px;
   box-sizing: border-box;
   display: ${({ hidden }) => (hidden ? 'none' : 'flex')};
   @media ${device.xs.max} {
      width: 100%;
   }
`

export const AddBtn = styled(Button)`
   background: ${({ theme }) => theme.palette.transparent};
   border: 1px solid ${({ theme }) => theme.palette.border};
`
