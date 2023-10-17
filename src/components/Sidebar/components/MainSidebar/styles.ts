import { device } from '../../../../theme'
import { animated } from 'react-spring'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const SidebarContainer = styled(animated(Box))<{ hidden: boolean }>`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   flex-direction: column;
   width: 430px;
   box-sizing: border-box;
   position: relative;
   padding: 8px 8px 64px 8px;
   transform: translateX(${({ hidden }) => (hidden ? '100%' : '0%')});
   transition: all 50ms cubic-bezier(0.33, 0.63, 0.21, 0.74);
   @media (max-width: 900px) {
      width: 340px;
   }
   @media ${device.sm.max} {
      width: 100%;
   }
`
