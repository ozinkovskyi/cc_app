import { ReactComponent as Search } from '@material-design-icons/svg/filled/search.svg'
import { styled } from '@mui/system'
import { Box } from '@mui/material'
export const ConversationBtnGroupContainer = styled(Box)`
   display: flex;
   align-items: center;
   gap: 12px;
`

export const SearchIco = styled(Search)`
   fill: ${({ theme }) => theme.palette.white.secondary};
`
