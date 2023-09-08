import { MenuItem as MuiMenuItem } from '@mui/material'
import { styled } from '@mui/system'

export const SettingsListItemContainer = styled(MuiMenuItem)`
   background-color: ${({ theme }) => theme.palette.transparent};
   padding: 0 12px;
   height: 48px;
   min-height: 44px;
   box-sizing: border-box;
   border-radius: 12px;
   display: flex;
   gap: 20px;
   svg {
      fill: ${({ theme }) => theme.palette.white.secondary};
      width: 24px;
      height: 24px;
   }
`
