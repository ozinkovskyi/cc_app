import { ReactComponent as More } from '@material-design-icons/svg/filled/more_horiz.svg'
import { ReactComponent as Search } from '@material-design-icons/svg/filled/search.svg'
import { Avatar, Box } from '@mui/material'
import { styled } from '@mui/system'

export const ConversationHeaderContainer = styled(Box)`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   width: 100%;
   display: flex;
   padding: 8px 24px;
   align-items: center;
   height: 56px;
   box-sizing: border-box;
   justify-content: space-between;
`

export const ConversationAvatar = styled(Avatar)`
   width: 40px;
   height: 40px;
`

export const InterlocutorWrapper = styled(Box)`
   display: flex;
   align-items: center;
   gap: 8px;
`

export const ConversationBtnGroup = styled(Box)`
   display: flex;
   align-items: center;
   gap: 12px;
`

export const SearchIco = styled(Search)`
   fill: ${({ theme }) => theme.palette.white.secondary};
`
export const MoreIco = styled(More)`
   fill: ${({ theme }) => theme.palette.white.secondary};
`
