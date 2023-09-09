import { MenuItem as MuiMenuItem } from '@mui/material'
import { styled } from '@mui/system'

export const MenuItem = styled(MuiMenuItem)`
   background-color: ${({ theme }) => theme.palette.transparent};
   margin: 0 6px;
   padding: 0 12px;
   width: 262px;
   height: 32px;
   min-height: 32px;
   box-sizing: border-box;
   border-radius: 12px;
   display: flex;
   gap: 16px;
   svg {
      fill: ${({ theme }) => theme.palette.white.secondary};
      width: 20px;
      height: 20px;
   }
`
