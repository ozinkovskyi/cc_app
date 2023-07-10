import { ReactComponent as PencilIco } from '@material-design-icons/svg/filled/create.svg'
import { IconButton } from '@mui/material'
import { styled } from '@mui/system'

export const CreateConversationBtnContainer = styled(IconButton)<{
   hidden: boolean
}>`
   background: ${({ theme }) => theme.palette.blue.primary};
   width: 60px;
   height: 60px;
   display: flex;
   justify-content: center;
   align-items: center;
   border-radius: 50%;
   box-sizing: border-box;
   position: absolute;
   top: ${({ hidden }) => (hidden ? '150%' : 'calc(100% - 78px)')};
   left: calc(100% - 78px);
   transition: all 0.5s ease-in-out;
   -moz-transition: all 0.5s ease-in-out;
   -webkit-transition: all 0.5s ease-in-out;
   -o-transition: all 0.5s ease-in-out;
`

export const CreateIco = styled(PencilIco)`
   fill: ${({ theme }) => theme.palette.white.primary};
   width: 28px;
   height: 28px;
`
