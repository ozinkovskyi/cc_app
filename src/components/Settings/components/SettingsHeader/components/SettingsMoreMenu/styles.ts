import { SidebarMenuContainer } from '../../../../../Sidebar/components/MainSidebar/components/SidebarHeader/components/SiderbarMenu/styles'
import { ReactComponent as Logout } from '@material-design-icons/svg/filled/exit_to_app.svg'
import { ReactComponent as More } from '@material-design-icons/svg/filled/more_vert.svg'
import { ReactComponent as Delete } from '@material-design-icons/svg/filled/delete.svg'
import { MenuItem as MuiMenuItem } from '@mui/material'
import { styled } from '@mui/system'

export const MoreIco = styled(More)`
   fill: ${({ theme }) => theme.palette.white.secondary};
   width: 28px;
   height: 28px;
`

export const DeleteIco = styled(Delete)`
   fill: ${({ theme }) => theme.palette.coral.primary};
`
export const SettingsMoreMenuContainer = styled(SidebarMenuContainer)`
   .MuiMenu-paper {
      width: 180px;
   }
`
export const MenuItem = styled(MuiMenuItem)`
   background-color: ${({ theme }) => theme.palette.transparent};
   box-sizing: border-box;
   margin: 0 6px;
   padding: 0 12px;
   width: inherit;
   height: 32px;
   min-height: 32px;
   border-radius: 12px;
   display: flex;
   gap: 16px;
   svg {
      fill: ${({ theme }) => theme.palette.white.secondary};
      width: 20px;
      height: 20px;
   }
`

export const LogoutIco = styled(Logout)`
   fill: ${({ theme }) => theme.palette.white.secondary};
`
