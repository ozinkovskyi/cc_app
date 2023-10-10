import { SignUpBtn as Btn } from '../../../../components/common/Buttons'
import { Box, Typography } from '@mui/material'
import { device } from '../../../../theme'
import { styled } from '@mui/system'

export const HeroContainer = styled(Box)`
   border: 1px solid yellowgreen;
   background-color: transparent;
   position: relative;
   display: flex;
   flex-direction: column;
   align-items: center;
   justify-content: center;
   width: 100%;
   height: 100%;
   max-height: calc(100vh - 72px);
   user-select: none;
   box-sizing: border-box;
   padding: env(safe-area-inset-top, 0px) env(safe-area-inset-right, 0px)
      env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px);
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

   @media (max-width: 600px) {
      font-size: 58px;
      letter-spacing: -0.58px;
   }

   @media ${device.xs.max} {
      font-size: 42px;
   }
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

   @media (max-width: 600px) {
      font-size: 20px;
   }

   @media ${device.xs.max} {
      font-size: 18px;
   }
`

export const SignUpBtn = styled(Btn)`
   @media (max-width: 600px) {
      width: 106px;
      height: 45px;
   }
`
