import { ReactComponent as ArrowDownIco } from '@material-design-icons/svg/outlined/keyboard_arrow_down.svg'
import { Box, IconButton, Typography } from '@mui/material'
import { keyframes, styled } from '@mui/system'

export const HeroScrollContainer = styled(Box)`
   display: flex;
   align-items: center;
   gap: 16px;
`

export const HeroScrollLabel = styled(Typography)`
   color: ${({ theme }) => theme.palette.white.secondary};
   font-size: 14px;
   font-weight: 500;
   line-height: 18.2px; /* 130% */
`

const drumScrollAnimation = keyframes`
  0% {
    transform: translateY(0);
    opacity: 1;
  }

  40% {
    opacity: 1;
  }

  50% {
    transform: translateY(25px);  // увеличьте смещение по вертикали
    opacity: 0;
  }

  51% {
    transform: translateY(-25px);
  }

  52% {
    opacity: 0;
  }

  60%, 100% {
    opacity: 1;
  }
`

const scrollAnimation = keyframes`
  0%, 20%, 100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(10px);
  }
`

const breatheAnimation = keyframes`
  0%, 100% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.05); 
  }
`
export const ScrollBtn = styled(IconButton)`
   width: 42px;
   height: 42px;
   flex-shrink: 0;
   border-radius: 20px;
   border: 1px solid ${({ theme }) => theme.palette.white.secondary};
   overflow: hidden;
   animation: ${breatheAnimation} 1.5s infinite;
`

export const ScrollArrow = styled(ArrowDownIco)`
   fill: ${({ theme }) => theme.palette.white.secondary};
   animation: ${drumScrollAnimation} 2s infinite;
`
