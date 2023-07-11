import { styled } from '@mui/system'
import { device } from '../../theme'
import { Box } from '@mui/material'

export const SidebarContainer = styled(Box)<{ hidden: boolean }>`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   padding: 8px;
   flex-direction: column;
   width: 430px;
   box-sizing: border-box;
   position: relative;
   display: ${({ hidden }) => (hidden ? 'none' : 'flex')};
   border-right: 1px solid ${({ theme }) => theme.palette.gray.secondary};
   @media ${device.xs.max} {
      width: 100%;
   }
`
