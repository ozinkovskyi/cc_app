import {
   breatheAnimation,
   drumScrollAnimation,
} from '../../../../../../../../components/common/styles/animation'
import { ReactComponent as ArrowDownIco } from '@material-design-icons/svg/outlined/keyboard_arrow_down.svg'
import { Box, IconButton, Typography } from '@mui/material'
import { device } from '../../../../../../../../theme'
import { styled } from '@mui/system'

export const HeroScrollContainer = styled(Box)`
   display: flex;
   align-items: center;
   gap: 16px;
   z-index: 10;
`

export const HeroScrollLabel = styled(Typography)`
   color: ${({ theme }) => theme.palette.white.secondary};
   font-size: 14px;
   font-weight: 500;
   line-height: 18.2px; /* 130% */

   @media (max-width: 600px) {
      visibility: hidden;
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
