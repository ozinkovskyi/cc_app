import { animated } from 'react-spring'
import { styled } from '@mui/system'
import { device } from '../../theme'
import { Box } from '@mui/material'

export const SidebarContainer = styled(animated(Box))<{ hidden: boolean }>`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   flex-direction: column;
   width: 430px;
   box-sizing: border-box;
   position: relative;
   border-right: 1px solid ${({ theme }) => theme.palette.gray.secondary};
   padding: 8px 8px 64px 8px;
   transform: translateX(${({ hidden }) => (hidden ? '100%' : '0%')});
   transition: all 50ms cubic-bezier(0.33, 0.63, 0.21, 0.74);
`

export const SidebarWrapper = styled(animated(Box))<{ hidden: boolean }>`
   box-sizing: border-box;
   overflow: hidden;
   flex-shrink: 0;
   display: ${({ hidden }) => (hidden ? 'none' : 'flex')};
   @media ${device.xs.max} {
      width: 100%;
   }
`
