import { ReactComponent as Arrow } from '@material-design-icons/svg/filled/arrow_back.svg'
import { IconButton } from '@mui/material'
import { styled } from '@mui/system'

export const BackArrow = styled(Arrow)`
   fill: ${({ theme }) => theme.palette.white.secondary};
`

export const ArrowBtn = styled(IconButton)``
