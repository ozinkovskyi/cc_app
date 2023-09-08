import { animated } from 'react-spring'
import { styled } from '@mui/system'
import { device } from '../../theme'
import { Box } from '@mui/material'

export const SettingsContainer = styled(animated(Box))<{ hidden: boolean }>`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   padding: 8px;
   flex-direction: column;
   box-sizing: border-box;
   position: relative;
   border-left: 1px solid ${({ theme }) => theme.palette.gray.secondary};
   width: 430px;
   transition: all 50ms cubic-bezier(0.33, 0.63, 0.21, 0.74);
   transform: translateX(${({ hidden }) => (hidden ? '100%' : '0%')});
   flex-shrink: 0;
   @media ${device.xs.max} {
      width: 100%;
   }
`

export const ScrollContainer = styled(Box)<{ canScroll: boolean }>`
   height: 100%;
   overflow: auto;
   position: relative;

   ::-webkit-scrollbar {
      width: 6px;
      padding: 0;
      margin: 0;
   }

   ::-webkit-scrollbar-thumb {
      background-color: rgba(0, 0, 0, 0);
   }

   &:hover::-webkit-scrollbar-thumb {
      background-color: rgba(128, 128, 128, 0.3);
      border-radius: 6px;
   }

   ::-webkit-scrollbar-track {
      position: absolute;
      background-color: transparent;
   }
   margin-right: ${({ canScroll }) => (canScroll ? '-8px' : '0')};
`
