import {
   drumDownScrollAnimation,
   drumRollAnimation,
   drumScrollAnimation,
} from '../../../../../../components/common/styles/animation'
import { Box, Button, Typography } from '@mui/material'
import { styled } from '@mui/system'

export const HeroContainer = styled(Box)`
   display: flex;
   flex-direction: column;
   align-items: center;
   justify-content: center;
   width: 100%;
   height: calc(100vh - 76px);
   user-select: none;
`
export const HeroContentTitle = styled(Typography)`
   color: ${({ theme }) => theme.palette.white.primary};
   cursor: default;
   user-select: none;
   text-align: center;
   font-size: 80px;
   font-style: normal;
   font-weight: 800;
   line-height: 100%; /* 80px */
   letter-spacing: -0.8px;
`

export const HeroContentSubTitle = styled(Typography)`
   margin: 24px 0 40px 0;
   color: ${({ theme }) => theme.palette.white.primary};
   text-align: center;
   font-size: 24px;
   font-style: normal;
   font-weight: 700;
   line-height: 100%; /* 24px */
   letter-spacing: -0.24px;
   cursor: default;
   user-select: none;
   background: linear-gradient(
      126deg,
      #f3f0f3 11.05%,
      rgba(238, 190, 228, 0.8) 55.17%,
      rgba(233, 184, 223, 0.8) 71.82%,
      #e1aed7 90.3%
   );
   background-clip: text;
   -webkit-background-clip: text;
   -webkit-text-fill-color: transparent;
`

export const SignUpBtnWrapper = styled(Box)`
   display: flex;
   position: relative;
`
export const SignUpBtn = styled(Button)`
   overflow: hidden;
   text-transform: none;
   border-radius: 24px;
   width: 248px;
   height: 55px;
   color: ${({ theme }) => theme.palette.white.secondary};
   background-color: ${({ theme }) => theme.palette.purple.primary};
   padding: 0;
   border: none;

   p {
      font-weight: 600;
   }

   &:hover {
      background-color: transparent;
      border: 1px solid ${({ theme }) => theme.palette.white.secondary};
      p {
         animation: ${drumRollAnimation} 0.5s
            cubic-bezier(0.55, 0.085, 0.68, 0.53) 1 forwards;
      }
   }

   &:disabled {
      color: ${({ theme }) => theme.palette.grey[500]};
      background-color: ${({ theme }) => theme.palette.grey[200]};
      cursor: not-allowed;
   }
`
