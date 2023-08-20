import { SidebarMenuContainer } from '../Sidebar/components/SidebarHeader/components/SiderbarMenu/styles'
import { MenuItem as Item } from '../Sidebar/components/SidebarHeader/components/SidebarMenuItem/styles'

import { ReactComponent as Copy } from '@material-design-icons/svg/filled/copy_all.svg'
import { ReactComponent as Delete } from '@material-design-icons/svg/filled/delete.svg'
import { Role } from '../../models/storeModels/IMessage'
import { styled } from '@mui/system'
import { device } from '../../theme'
import { Box } from '@mui/material'
export const MsgContainer = styled(Box)<{ role: Role }>`
   display: flex;
   max-width: 440px;
   flex-direction: column;
   border-radius: 16px;
   padding: 8px 16px;
   background-color: ${({ role, theme }) =>
      role === 'user'
         ? `${theme.palette.blue.primary}`
         : `${theme.palette.gray.secondary}`};
   @media ${device.md.max} {
      max-width: 70%;
   }
   @media ${device.xs.max} {
      max-width: 80%;
   }
`

export const MsgWrapper = styled(Box)<{ role: Role }>`
   margin: 4px 0;
   box-sizing: border-box;
   display: inline-flex;
   align-items: ${({ role }) => (role === 'user' ? 'flex-end' : 'flex-start')};
   justify-content: ${({ role }) =>
      role === 'user' ? 'flex-end' : 'flex-start'};
   word-break: break-word;
   white-space: pre-wrap;
`

export const DeleteIco = styled(Delete)`
   fill: ${({ theme }) => theme.palette.coral.primary};
`
export const CopyIco = styled(Copy)`
   fill: ${({ theme }) => theme.palette.coral.primary};
`
export const MessageMenuContainer = styled(SidebarMenuContainer)`
   .MuiMenu-paper {
      width: 160px;
   }
`
export const MenuItem = styled(Item)`
   box-sizing: border-box;
   width: inherit;
`
