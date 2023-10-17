import { animated } from 'react-spring'
import { styled } from '@mui/system'
import { device } from '../../theme'
import { Box } from '@mui/material'

export const SidebarWrapper = styled(animated(Box))<{ hidden: boolean }>`
   box-sizing: border-box;
   overflow: hidden;
   flex-shrink: 0;
   display: ${({ hidden }) => (hidden ? 'none' : 'flex')};
   border: 1px solid red;

   @media ${device.sm.max} {
      width: 100%;
   }
`
