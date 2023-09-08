import { ReactComponent as Edit } from '@material-design-icons/svg/filled/edit.svg'
import { IconButton } from '@mui/material'
import { styled } from '@mui/system'

export const EditIco = styled(Edit)`
   fill: ${({ theme }) => theme.palette.white.secondary};
   width: 28px;
   height: 28px;
`

export const EditBtn = styled(IconButton)``
