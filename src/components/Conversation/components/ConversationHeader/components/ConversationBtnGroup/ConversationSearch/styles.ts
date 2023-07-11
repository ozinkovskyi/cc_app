import { ReactComponent as Search } from '@material-design-icons/svg/filled/search.svg'
import { styled } from '@mui/system'

export const SearchIco = styled(Search)`
   fill: ${({ theme }) => theme.palette.white.secondary};
`
