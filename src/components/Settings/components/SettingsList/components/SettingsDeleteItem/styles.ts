import { Box, MenuItem as MuiMenuItem } from '@mui/material'
import { styled } from '@mui/system'

export const SettingsDeleteWrapper = styled(Box)``
export const SettingsDeleteItemContainer = styled(MuiMenuItem)`
   background-color: ${({ theme }) => theme.palette.transparent};
   padding: 0 12px;
   height: 48px;
   min-height: 44px;
   box-sizing: border-box;
   border-radius: 12px;
   display: flex;
   gap: 20px;

   p {
      transition: color 0.3s ease-in-out;
      color: ${({ theme }) => theme.palette.white.primary};
   }
   svg {
      fill: ${({ theme }) => theme.palette.white.secondary};

      width: 24px;
      height: 24px;
   }

   &:hover {
      fill: ${({ theme }) => theme.palette.red.primary};
      background: ${({ theme }) => theme.palette.modal.hover};
      p {
         color: ${({ theme }) => theme.palette.red.primary};
      }
   }
`

export const DivideLine = styled(Box)`
   background: ${({ theme }) => theme.palette.black.primary};
   height: 6px;
   width: 100%;
   margin: 16px 0;
`
