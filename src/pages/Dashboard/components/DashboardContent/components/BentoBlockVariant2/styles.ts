import bg_line from '../../../../../../assets/img/bg_line.png'
import { device } from '../../../../../../theme'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const BentoBlockWrapper = styled(Box)`
   margin: 80px 0 0 0;
   box-sizing: border-box;
   display: flex;
   flex-direction: column;
   z-index: 2;
`

export const BentoBlockContainer = styled(Box)`
   position: relative;

   box-sizing: border-box;
   padding: 24px;
   display: flex;
   flex-direction: column;
   justify-content: flex-end;
   height: inherit;
   border-radius: 24px;
   background: linear-gradient(
      118deg,
      rgba(43, 47, 61, 0.16) 0.56%,
      rgba(54, 58, 74, 0.16) 26.95%,
      rgba(71, 78, 104, 0.2) 59.27%,
      rgba(76, 85, 120, 0.24) 97.51%
   );
   box-shadow: 0 20px 40px 0 rgba(36, 23, 34, 0.14);
   backdrop-filter: blur(30px);
   -webkit-backdrop-filter: blur(30px);

   z-index: 1;

   &:before {
      content: '';
      position: absolute;
      top: -2px;
      left: -2px;
      right: -2px;
      bottom: -2px;
      z-index: -1;
      border-radius: 24px;
      background: linear-gradient(90deg, #2e303a, #4c5578, #6f7aa5);
      padding: 1px; /* Adjust padding to fit the border width */
      -webkit-mask: linear-gradient(#fff 0 0) content-box,
         linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
   }

   h1 {
      font-size: 40px;
      font-weight: 800;
      margin: 0 0 8px 0;
   }

   h3 {
      width: 85%;
   }

   @media ${device.md.max} {
      h1 {
         font-size: 34px;
         margin: 0 0 16px 0;
      }

      h3 {
         width: 100%;
      }
   }
   @media ${device.sm.max} {
      h1 {
         font-size: 28px;
      }
   }
`

export const BentoBlockFirstRow = styled(Box)`
   display: flex;
   height: 360px;
   gap: 30px;

   & > :nth-of-type(1) {
      width: 100%;
      overflow: hidden;
      position: relative;
   }
   & > :nth-of-type(2) {
      flex: 0 0 25%;
   }
   & > :nth-of-type(2) {
      flex: 0 0 25%;
   }
   @media (max-width: 700px) {
      height: 880px;
      flex-direction: column;
   }
   @media (max-width: 1260px) {
      & > :nth-of-type(1) {
         h1 {
            font-size: 24px;
            margin: 0 0 16px 0;
         }
      }
   }
`

export const BentoSubBlockContainer = styled(Box)`
   display: flex;
   flex-direction: column;
   gap: 30px;
   height: inherit;

   @media (max-width: 700px) {
      height: 880px;

      flex-direction: column;
      & > :first-of-type {
         flex: 5 1 0;
      }

      & > :nth-of-type(2) {
         flex: 5 1 0;
      }
   }
`

export const BentoBlockSecondRow = styled(Box)`
   box-sizing: border-box;
   margin: 30px 0 0 0;
   display: flex;
   gap: 30px;

   & > :first-of-type {
      flex: 4 1 0;
      h3 {
         width: 100%;
      }
   }

   & > :nth-of-type(2) {
      flex: 6 1 0;
   }

   @media (max-width: 700px) {
      flex-direction: column;
      & > :first-of-type {
         flex: 3.3 1 0;
      }

      & > :nth-of-type(2) {
         flex: 6.6 1 0;
      }
   }
`

export const SpecialBentoBlockContainer = styled(Box)`
   font-feature-settings: 'liga' off, 'clig' off;
   font-family: Manrope, sans-serif;
   font-size: clamp(24px, 5vw, 60px); /* Адаптивный шрифт */
   font-style: normal;
   font-weight: 700;
   line-height: 120%;
   letter-spacing: -1.2px;
   background: linear-gradient(
      98deg,
      #fff 1.27%,
      #d5daee 42.68%,
      #9fa7c7 69.79%,
      #7b86ae 133.05%
   );
   background-clip: text;
   -webkit-background-clip: text;
   -webkit-text-fill-color: transparent;
`

export const BentoTagContainer = styled(Box)`
   display: flex;
   flex-direction: column;
   overflow: hidden;
   box-sizing: border-box;
   width: calc(100% + 26px);
   position: absolute;
   top: 26px;
   left: -26px;
`

export const BentoTag = styled(Box)<{ hasOpacity: boolean }>`
   display: inline-flex;
   contain: ${({ theme }) => theme.palette.white.secondary};
   width: 100%;
   padding: 0 16px;
   justify-content: center;
   align-items: center;
   gap: 16px;
   border-radius: 16px;
   border: 1px solid #6f7aa5;
   opacity: ${(props) => (props.hasOpacity ? 0.5 : 1)};
   height: 37px;
   white-space: nowrap;
   text-overflow: ellipsis;
`

export const BentoImgContainer = styled(Box)`
   width: 100%;

   &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: url(${bg_line});
      background-size: 100%;
      background-repeat: no-repeat;
      width: 100%;
      z-index: -1;
   }
`

export const BentoMsgContainer = styled(Box)`
   display: flex;
   flex-direction: column;
   width: 100%;
   gap: 12px;
   align-items: flex-end;
   margin: 0 0 24px 0;
`
