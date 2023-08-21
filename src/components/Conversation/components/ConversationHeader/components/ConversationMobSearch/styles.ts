import { ReactComponent as Search } from '@material-design-icons/svg/filled/search.svg'
import { Box, Input } from '@mui/material'
import { styled } from '@mui/system'

export const SearchInput = styled(Input)`
   touch-action: manipulation;
   background-color: ${({ theme }) => theme.palette.gray.primary};
   display: flex;
   width: 100%;
   padding: 11px 16px;
   margin: 0 0 0 8px;
   flex-direction: row;
   align-items: center;
   gap: 10px;
   border-radius: 16px;
   height: 40px;
`

export const ConversationMobSearchWrapper = styled(Box)`
   box-sizing: border-box;
   display: flex;
   align-items: center;
   width: 100%;
`

export const SearchIco = styled(Search)`
   fill: ${({ theme }) => theme.palette.white.secondary};
   height: 18px;
   width: 18px;
`
