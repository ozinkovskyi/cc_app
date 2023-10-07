import {
   fadeInAnimation,
   fadeOutAnimation,
} from '../../../../../../../../../../../../components/common/styles/animation'
import { ReactComponent as Light } from '@material-design-icons/svg/filled/light_mode.svg'
import { ReactComponent as Dark } from '@material-design-icons/svg/filled/dark_mode.svg'
import { ThemeType } from '../../../../../../../../../../../../constants'
import { IconButton } from '@mui/material'
import { styled } from '@mui/system'

export const ThemeToggleBtn = styled(IconButton)<{ selected: ThemeType }>`
   position: relative;
   display: flex;
   align-items: center;
   justify-content: center;
   width: 42px;
   height: 42px;
   flex-shrink: 0;
   border-radius: 20px;
   border: 1px solid ${({ theme }) => theme.palette.gray.secondary};
   transition: all 0.3s ease-in-out;

   span {
      position: absolute;
      top: 22%;
      left: 20%;
      transform: translate(-50%, -50%);
      backface-visibility: hidden;
      perspective: 1000px;
   }

   .fadeIn {
      animation: ${fadeInAnimation} 0.6s forwards;
   }

   .fadeOut {
      animation: ${fadeOutAnimation} 0.6s forwards;
   }
   &:hover {
      border: 1px solid ${({ theme }) => theme.palette.white.secondary};
   }
`

export const LightIco = styled(Light)`
   fill: ${({ theme }) => theme.palette.white.secondary};
`

export const DarkIco = styled(Dark)`
   fill: ${({ theme }) => theme.palette.white.secondary};
`
