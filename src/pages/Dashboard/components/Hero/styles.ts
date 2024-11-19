import { SignUpBtn as Btn } from '../../../../components/common/Buttons'
import { Box, Button, Typography } from '@mui/material'
import { keyframes, styled } from '@mui/system'
import { device } from '../../../../theme'

export const HeroContainer = styled(Box)`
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

export const HeroContentTitle = styled(Box)`
   display: flex;
   box-sizing: content-box;

   img {
      max-width: 100%;
      height: auto;
      -webkit-user-drag: none;
      user-drag: none;
      -moz-user-select: none;
      -webkit-user-select: none;
      -ms-user-select: none;
      user-select: none;
   }
`

export const HeroContentSubTitleWrapper = styled(Box)`
   display: flex;
   align-items: center;
   justify-content: center;
   margin: 24px 0 40px 0;
   width: fit-content;
   max-width: 100%;
   transition: all 2.5s ease-in-out;

   @media (max-width: 750px) {
      flex-direction: column;
      gap: 16px;
   }
`

export const HeroContentSubTitle = styled(Typography)`
   color: ${({ theme }) => theme.palette.white.secondary};
   text-align: center;
   font-size: 20px;
   font-style: normal;
   font-weight: 500;
   line-height: 150%; /* 30px */

   @media (max-width: 600px) {
      font-size: 20px;
   }

   @media ${device.xs.max} {
      font-size: 18px;
   }
`

export const HeroSubtitleBtn = styled(Box)`
   z-index: 10;
   display: flex;
   box-sizing: border-box;
   cursor: default;
   border-radius: 24px;
   margin: 0 0 0 16px;
   text-transform: none;
   font-size: 20px;
   position: relative;
   width: max-content;
   height: 50px;
   border: 1px solid #c5c0ef;
   align-items: center;
   justify-content: center;
   overflow: hidden;
   background-color: transparent;
   box-shadow: 2px 4px 5px #4c5678;

   &:hover {
      background: transparent;
   }
`

export const GlowEffect = styled(Box)`
   padding: 8px 16px;
   width: inherit;
   height: inherit;
   border-radius: 24px;
   border-width: 1px;
   border-color: rgba(76, 86, 120, 0.8);
   box-shadow: 0 0 10px rgba(76, 86, 120, 0.8);
   background-color: transparent;
   display: flex;
   align-items: center;
   justify-content: center;
`
const fadeInOut = keyframes`
   0% {
      opacity: 0;
   }
   50% {
      opacity: 1;
   }
   100% {
      opacity: 0;
   }
`

const fadeIn = keyframes`
   0% {
      opacity: 0;
   }
   100% {
      opacity: 1;
   }
`

export const HeroSubtitleTypography = styled(Typography)`
   overflow: hidden;
   white-space: nowrap;
   font-weight: 500;
   opacity: 0;
   max-width: 0;
   transition: all 2.5s ease-in-out;
   &.active {
      opacity: 1;
      max-width: max-content;
   }

   &.inactive {
      max-height: 0;
   }
`

export const SignUpBtn = styled(Btn)`
   @media (max-width: 600px) {
      width: 106px;
      height: 45px;
   }
`
