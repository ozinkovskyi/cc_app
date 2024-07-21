import { device } from '../../../../../../theme'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const BentoBlockWrapper = styled(Box)`
   margin: 80px 0 0 0;
   box-sizing: border-box;
   display: flex;
   flex-direction: column;
`

export const BentoBlockContainer = styled(Box)`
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
      margin: 0 0 32px 0;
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

   @media (max-width: 700px) {
      height: 880px;
      flex-direction: column;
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
   height: 750px;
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
      height: 1320px;

      flex-direction: column;
      & > :first-of-type {
         flex: 3.3 1 0;
      }

      & > :nth-of-type(2) {
         flex: 6.6 1 0;
      }
   }
`
