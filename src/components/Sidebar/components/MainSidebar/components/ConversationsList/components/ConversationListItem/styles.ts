import { styled } from '@mui/system'

import { MoreMenuContainer } from '../../../../../../../Conversation/components/ConversationHeader/components/ConversationBtnGroup/MoreMenu/styles'
import { Box, Avatar, Typography } from '@mui/material'

export const ConversationListItemContainer = styled(Box)<{
   selected: boolean
}>`
   box-sizing: border-box;
   display: flex;
   background-color: ${({ theme, selected }) =>
      selected ? theme.palette.gray.secondary : theme.palette.black.secondary};
   border-radius: 16px;
   padding: 10px 12px;
   width: 100%;
   height: 76px;
   cursor: pointer;
   &:hover {
      background-color: ${({ theme }) => theme.palette.gray.primary};
   }
`
export const ConversationListItemContent = styled(Box)`
   display: flex;
   flex-direction: column;
   justify-content: center;
   width: 100%;
   overflow: hidden;
   text-overflow: ellipsis;
   margin: 0 0 0 8px;
`

export const FirstRowContent = styled(Box)`
   display: flex;
   justify-content: space-between;
   align-items: center;
   margin: 0 0 2px 0;
   p:nth-child(2) {
      font-size: 12px;
   }
`
export const SecondRowContent = styled(Typography)`
   overflow-wrap: break-word;
`

export const AvatarImg = styled(Avatar)`
   width: 56px;
   height: 56px;
`

export const ConversationMenuContainer = styled(MoreMenuContainer)``
