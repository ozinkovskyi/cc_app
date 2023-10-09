import { Box, Typography } from '@mui/material'
import { styled } from '@mui/system'

export const ThemeToggleContainer = styled(Box)`
   transition: all 0.3s ease-in-out;

   position: relative;
   display: flex;
   align-items: center;
   justify-content: center;
   gap: 16px;
   width: 115px;
   height: 41px;
   border: 1px solid ${({ theme }) => theme.palette.gray.secondary};
   border-radius: 20px;

   &:hover {
      border: 1px solid ${({ theme }) => theme.palette.white.secondary};
   }
`

export const ThemeOptionContainer = styled(Typography)<{ active?: boolean }>`
   cursor: pointer;
   font-size: 14px;
   font-style: normal;
   font-weight: 400;
   line-height: 18.2px;

   color: ${({ theme, active }) =>
      active ? theme.palette.white.primary : theme.palette.white.secondary};

   &:hover {
      color: ${({ theme }) => theme.palette.white.primary};
   }
`

export const LightLine = styled(Box)<{ selected: string }>`
   position: absolute;
   top: 100%;
   width: 30px;
   height: 1px;
   left: ${({ selected }) => (selected === 'Dark' ? '17%' : '58%')};
   background: linear-gradient(
      90deg,
      rgba(255, 255, 255, 0) 1.56%,
      rgba(255, 255, 255, 0.3) 15.62%,
      rgba(255, 255, 255, 0.6) 32.29%,
      #efefef 50%,
      rgba(255, 255, 255, 0.6) 68.23%,
      rgba(255, 255, 255, 0.3) 84.96%,
      rgba(255, 255, 255, 0) 98.19%
   );
   transition: left 0.4s ease-in-out;
`
