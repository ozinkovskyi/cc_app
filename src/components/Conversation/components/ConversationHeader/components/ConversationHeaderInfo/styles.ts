import { Avatar, Box } from '@mui/material'
import { styled } from '@mui/system'

export const HeaderInfoWrapper = styled(Box)`
   display: flex;
   align-items: center;
   gap: 8px;
`

export const ConversationAvatar = styled(Avatar)`
   width: 40px;
   height: 40px;
   background-color: ${({ theme }) => theme.palette.white.secondary};
`
