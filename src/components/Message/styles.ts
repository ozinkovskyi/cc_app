import { SidebarMenuContainer } from '../Sidebar/components/MainSidebar/components/SidebarHeader/components/SiderbarMenu/styles'
import { MenuItem as Item } from '../Sidebar/components/MainSidebar/components/SidebarHeader/components/SidebarMenuItem/styles'

import { ReactComponent as Copy } from '@material-design-icons/svg/filled/copy_all.svg'
import { ReactComponent as Delete } from '@material-design-icons/svg/filled/delete.svg'
import { Role } from '../../models/storeModels/IMessage'
import { styled } from '@mui/system'
import { device } from '../../theme'
import { Box } from '@mui/material'
export const MsgContainer = styled(Box)<{ role: Role; shiftDate: boolean }>`
   box-sizing: border-box;
   display: flex;
   max-width: 440px;
   flex-direction: ${({ shiftDate }) => (shiftDate ? 'column' : 'row')};
   border-radius: 16px;
   padding: ${({ shiftDate }) => (shiftDate ? '6px 8px' : '6px 8px 8px 8px')};
   background-color: ${({ role, theme }) =>
      role === 'user'
         ? `${theme.palette.purple.primary}`
         : `${theme.palette.gray.secondary}`};
   @media ${device.md.max} {
      max-width: 70%;
   }

   p:nth-of-type(2) {
      transform: ${({ shiftDate }) =>
         shiftDate ? 'translateY(0%)' : 'translateY(35%)'};
      font-size: 12px;
      text-align: right;
      margin: 0 0 0 6px;
   }
`

export const MsgWrapper = styled(Box)<{ role: Role }>`
   margin: 8px 0;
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
