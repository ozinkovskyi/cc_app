import { ReactComponent as Arrow } from '@material-design-icons/svg/filled/arrow_back.svg'
import { Box, IconButton } from '@mui/material'
import { styled } from '@mui/system'

export const BackArrow = styled(Arrow)`
   fill: ${({ theme }) => theme.palette.white.secondary};
`

export const ArrowBtn = styled(IconButton)``
export const SidebarHeaderContainer = styled(Box)`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   padding: 0 6px 8px 6px;
   display: flex;
   align-items: center;
   cursor: default;
   gap: 14px;
`
