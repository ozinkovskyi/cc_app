import { styled } from '@mui/system'

import { MoreMenuContainer } from '../../../../../../../Conversation/components/ConversationHeader/components/ConversationBtnGroup/MoreMenu/styles'
import { Box, Avatar, Typography } from '@mui/material'

export const ConversationListItemContainer = styled(Box)<{
   selected: boolean
}>`
   box-sizing: border-box;
   display: flex;
   background-color: ${({ theme, selected }) =>
      selected ? theme.palette.purple.primary : theme.palette.black.secondary};
   border-radius: 16px;
   padding: 12px 16px;
   width: 100%;
   height: 76px;
   cursor: pointer;
   &:hover {
      background-color: ${({ theme, selected }) =>
         selected ? theme.palette.purple.primary : theme.palette.gray.primary};
   }
   p {
      color: ${({ theme, selected }) =>
         selected
            ? theme.palette.white.primary
            : theme.palette.white.secondary};
   }
`
export const ConversationListItemContent = styled(Box)`
   display: flex;
   flex-direction: column;
   justify-content: center;
   width: 100%;
   overflow: hidden;
   text-overflow: ellipsis;
   box-sizing: border-box;
`

export const FirstRowContent = styled(Box)`
   display: flex;
   box-sizing: border-box;
   justify-content: space-between;
   align-items: center;
   margin: 0 0 2px 0;

   p:nth-of-type(2) {
      font-size: 12px;
   }
`
export const SecondRowContent = styled(Typography)`
   overflow-wrap: break-word;
   text-overflow: ellipsis;
   white-space: nowrap;
   overflow: hidden;
   max-width: 100%;
`

export const AvatarImg = styled(Avatar)`
   width: 56px;
   height: 56px;
   margin: 0 8px 0 0;
`

export const ConversationMenuContainer = styled(MoreMenuContainer)``
