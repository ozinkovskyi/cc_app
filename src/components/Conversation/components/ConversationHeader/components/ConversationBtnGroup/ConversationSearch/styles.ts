import { ReactComponent as Search } from '@material-design-icons/svg/filled/search.svg'
import { device } from '../../../../../../../theme'
import { IconButton } from '@mui/material'
import { styled } from '@mui/system'

export const SearchIco = styled(Search)`
   fill: ${({ theme }) => theme.palette.white.secondary};
`
export const SearchButton = styled(IconButton)`
   @media ${device.sm.max} {
      display: none;
   }
`
