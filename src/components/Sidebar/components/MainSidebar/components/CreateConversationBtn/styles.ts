import { ReactComponent as PencilIco } from '@material-design-icons/svg/filled/create.svg'
import { IconButton } from '@mui/material'
import { animated } from 'react-spring'
import { styled } from '@mui/system'

export const CreateConversationBtnContainer = styled(animated(IconButton))<{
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
   opacity: ${({ hidden }) => (hidden ? '0' : '1')};
   transform: translateY(${({ hidden }) => (hidden ? '20px' : '0')});
   transition: transform 0.1s cubic-bezier(0.33, 0.63, 0.21, 0.74);
   -moz-transition: transform 0.1s cubic-bezier(0.33, 0.63, 0.21, 0.74);
   -webkit-transition: transform 0.1s cubic-bezier(0.33, 0.63, 0.21, 0.74);
   -o-transition: transform 0.1s cubic-bezier(0.33, 0.63, 0.21, 0.74);
   z-index: 99;

   &:hover {
      background-color: ${({ theme }) => theme.palette.gray.secondary};
   }
`

export const CreateIco = styled(PencilIco)`
   fill: ${({ theme }) => theme.palette.white.primary};
   width: 28px;
   height: 28px;
`
