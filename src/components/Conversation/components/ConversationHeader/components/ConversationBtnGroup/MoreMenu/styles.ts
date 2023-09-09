import { SidebarMenuContainer } from '../../../../../../Sidebar/components/MainSidebar/components/SidebarHeader/components/SiderbarMenu/styles'
import { MenuItem as Item } from '../../../../../../Sidebar/components/MainSidebar/components/SidebarHeader/components/SidebarMenuItem/styles'
import { ReactComponent as More } from '@material-design-icons/svg/filled/more_vert.svg'
import { ReactComponent as Delete } from '@material-design-icons/svg/filled/delete.svg'
import { styled } from '@mui/system'

export const MoreIco = styled(More)`
   fill: ${({ theme }) => theme.palette.white.secondary};
`

export const DeleteIco = styled(Delete)`
   fill: ${({ theme }) => theme.palette.coral.primary};
`
export const MoreMenuContainer = styled(SidebarMenuContainer)`
   .MuiMenu-paper {
      width: 180px;
   }
`
export const MenuItem = styled(Item)`
   box-sizing: border-box;
   width: inherit;
`
