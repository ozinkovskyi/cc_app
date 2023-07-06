import { styled } from '@mui/system'

import { Box, Avatar, Typography } from '@mui/material'

export const ConversationListItemContainer = styled(Box)<{
   isSelected: boolean
}>`
   box-sizing: border-box;
   display: flex;
   background-color: ${({ theme, isSelected }) =>
      isSelected
         ? theme.palette.gray.secondary
         : theme.palette.black.secondary};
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
   width: 100%;
   overflow: hidden;
   text-overflow: ellipsis;
   margin: 0 0 0 8px;
`

export const FirstRowContent = styled(Box)`
   display: flex;
   justify-content: space-between;
   align-items: center;
`
export const SecondRowContent = styled(Typography)`
   line-height: 120%;
   overflow-wrap: break-word;
`

export const AvatarImg = styled(Avatar)`
   width: 56px;
   height: 56px;
`
