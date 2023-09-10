import { ReactComponent as Search } from '@material-design-icons/svg/filled/search.svg'
import { Input } from '@mui/material'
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
   box-sizing: border-box;
   &:hover {
      box-shadow: 0 0 0 1px ${({ theme }) => theme.palette.white.secondary};
   }
   &:focus-within {
      box-shadow: 0 0 0 2px ${({ theme }) => theme.palette.purple.primary};
      svg {
         fill: ${({ theme }) => theme.palette.purple.primary};
      }
   }
`

export const SearchIco = styled(Search)`
   fill: ${({ theme }) => theme.palette.white.secondary};
`
