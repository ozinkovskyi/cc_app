import { Box, Button, Typography } from '@mui/material'
import { styled, keyframes } from '@mui/system'

export const DashboardHeaderContainer = styled(Box)`
   width: inherit;
   display: flex;
   justify-content: space-between;
   box-sizing: border-box;
   align-items: center;
`

export const DashboardHeaderBtnGroup = styled(Box)`
   display: flex;
   align-items: center;
   box-sizing: border-box;
   gap: 24px;
`

export const LoginBtn = styled(Typography)`
   cursor: pointer;
`

const shineAnimation = keyframes`
  0% {
    background-position: -200% -200%;
  }
  100% {
    background-position: 200% 200%;
  }
`

export const SignUpBtn = styled(Button)`
   width: 202px;
   height: 51px;
   border-radius: 16px;
   color: ${({ theme }) => theme.palette.black.primary};
   background-color: ${({ theme }) => theme.palette.white.primary};
   padding: 0;
   font-size: 16px;
   font-style: normal;
   font-weight: 700;
   line-height: 120%;
   text-transform: none;
   position: relative;
   overflow: hidden;

   &:before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 50%;
      height: 100%;
      background: linear-gradient(
         90deg,
         transparent,
         rgba(255, 255, 255, 0.8),
         transparent
      );
      transform: skewX(-25deg) translateX(-100%);
      transition: 0.7s all ease-in-out;
      animation: ${shineAnimation} 1.5s linear infinite;
   }

   &:hover:before {
      transform: skewX(-25deg) translateX(300%);
   }
   &:hover {
      color: ${({ theme }) => theme.palette.white.primary};
   }

   &:disabled {
      color: ${({ theme }) => theme.palette.grey[500]};
      background-color: ${({ theme }) => theme.palette.grey[200]};
      cursor: not-allowed;

      &:before {
         animation: none;
      }
   }
`
