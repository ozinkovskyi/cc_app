import { ScrollContainer } from '../styles'
import { device } from '../../../theme'
import { animated } from 'react-spring'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const SidebarContainer = styled(animated(Box))<{ hidden: boolean }>`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   padding: 8px;
   flex-direction: column;
   box-sizing: border-box;
   position: relative;
   width: 430px;
   transition: all 50ms cubic-bezier(0.33, 0.63, 0.21, 0.74);
   transform: translateX(${({ hidden }) => (hidden ? '100%' : '0%')});
   flex-shrink: 0;
   @media ${device.xs.max} {
      width: 100%;
   }
`

export const ScrollSidebarContainer = styled(ScrollContainer)<{
   canScroll: boolean
}>`
   box-sizing: border-box;
   margin-right: ${({ canScroll }) => (canScroll ? '-8px' : '0')};
`
