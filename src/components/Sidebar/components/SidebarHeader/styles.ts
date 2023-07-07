import { ReactComponent as Menu } from '@material-design-icons/svg/filled/menu.svg'
import { device } from '../../../../theme'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const SidebarHeaderContainer = styled(Box)`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   padding: 0 6px 8px 6px;
   display: flex;
   @media ${device.sm.max} {
      display: none;
   }
`

export const MenuIco = styled(Menu)`
   fill: ${({ theme }) => theme.palette.white.secondary};
   padding: 0;
`
