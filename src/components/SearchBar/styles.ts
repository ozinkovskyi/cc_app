import { ReactComponent as Close } from '@material-design-icons/svg/filled/close.svg'
import { Box, Input, Typography } from '@mui/material'
import { animated } from 'react-spring'
import { styled } from '@mui/system'
import { device } from '../../theme'

export const SearchBarContainer = styled(animated(Box))<{ hidden: boolean }>`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   padding: 8px 0 8px 8px;
   flex-direction: column;
   width: ${({ hidden }) => (hidden ? '0' : '430px')};
   box-sizing: border-box;
   position: relative;
   display: ${({ hidden }) => (hidden ? 'none' : 'flex')};
   border-left: 1px solid ${({ theme }) => theme.palette.gray.secondary};
   transition: all 0.1s cubic-bezier(0.33, 0.63, 0.21, 0.74);
   @media ${device.xs.max} {
      width: 100%;
   }
`

export const SearchBarHeaderContainer = styled(Box)`
   padding: 0 6px 8px 6px;
   display: flex;
`

export const SearchInput = styled(Input)`
   touch-action: manipulation;
   background-color: ${({ theme }) => theme.palette.gray.primary};
   display: flex;
   width: 100%;
   padding: 11px 16px;
   margin: 0 0 0 8px;
   flex-direction: row;
   align-items: center;
   gap: 10px;
   border-radius: 16px;
   height: 40px;
   &:hover {
      box-shadow: 0 0 0 1px ${({ theme }) => theme.palette.white.secondary};
   }
   &:focus-within {
      box-shadow: 0 0 0 2px ${({ theme }) => theme.palette.purple.primary};
      svg {
         fill: ${({ theme }) => theme.palette.purple.primary};
      }
   }
`

export const SearchBarContentContainer = styled(Box)`
   display: flex;
   flex-direction: column;
   width: 100%;
   height: 100%;
   overflow: auto;
   box-sizing: border-box;

   ::-webkit-scrollbar {
      width: 6px;
   }

   ::-webkit-scrollbar-thumb {
      background-color: rgba(0, 0, 0, 0);
   }

   &:hover::-webkit-scrollbar-thumb {
      background-color: rgba(128, 128, 128, 0.3);
      border-radius: 6px;
   }

   ::-webkit-scrollbar-track {
      background-color: transparent;
   }
   padding-right: 8px;
`

export const CountContainer = styled(Typography)`
   padding: 18px;
`

export const CloseIco = styled(Close)`
   fill: ${({ theme }) => theme.palette.white.secondary};
`
