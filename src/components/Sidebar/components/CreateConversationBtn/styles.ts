import { ReactComponent as PencilIco } from '@material-design-icons/svg/filled/create.svg'
import { IconButton } from '@mui/material'
import { styled } from '@mui/system'

export const CreateConversationBtnContainer = styled(IconButton)<{
   hidden: boolean
}>`
   background: ${({ theme }) => theme.palette.blue.primary};
   width: 60px;
   height: 60px;
   display: ${({ hidden }) => (hidden ? 'none' : 'flex')};
   justify-content: center;
   align-items: center;
   border-radius: 50%;
   box-sizing: border-box;
`

export const CreateIco = styled(PencilIco)`
   fill: ${({ theme }) => theme.palette.white.primary};
   width: 28px;
   height: 28px;
`
