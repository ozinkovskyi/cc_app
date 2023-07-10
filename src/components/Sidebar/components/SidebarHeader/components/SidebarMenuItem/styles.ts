import { MenuItem as MuiMenuItem } from '@mui/material'
import { styled } from '@mui/system'

export const MenuItem = styled(MuiMenuItem)`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   padding: 16px 24px;
   width: 262px;
   height: 32px;
   box-sizing: border-box;
   display: flex;
   gap: 16px;
   svg {
      fill: ${({ theme }) => theme.palette.white.secondary};
      width: 20px;
      height: 20px;
   }
`
