import { ReactComponent as DownArrowIco } from '@material-design-icons/svg/filled/keyboard_arrow_down.svg'
import { ReactComponent as UpArrowIco } from '@material-design-icons/svg/filled/keyboard_arrow_up.svg'
import { Box, IconButton } from '@mui/material'
import { styled } from '@mui/system'

export const ConversationSearchBarContainer = styled(Box)`
   background-color: ${({ theme }) => theme.palette.gray.secondary};
   height: 50px;
   width: 100%;
   display: flex;
   justify-content: space-between;
   align-items: center;
   box-sizing: border-box;
   overflow: hidden;
   position: absolute;
   top: calc(100% - 46px);
   left: 0;
   padding: 4px 16px 8px 16px;
`

export const ArrowsWrapper = styled(Box)``
export const ArrowBtn = styled(IconButton)`
   height: 40px;
   width: 40px;
   box-sizing: border-box;
   margin: 0 2px;
   &:not([disabled]) {
      border: 1px solid ${({ theme }) => theme.palette.border};
   }
`

export const UpArrow = styled(UpArrowIco)`
   width: 28px;
   height: 28px;
   fill: ${({ theme }) => theme.palette.white.secondary};
`

export const DownArrow = styled(DownArrowIco)`
   width: 28px;
   height: 28px;
   fill: ${({ theme }) => theme.palette.white.secondary};
`
