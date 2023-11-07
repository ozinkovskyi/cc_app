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
   box-shadow: 0 20px 40px 0 rgba(36, 23, 34, 0.14);
   backdrop-filter: blur(50px);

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

   & > :first-of-type {
      flex: 6 1 0;
      border: 1px solid
         ${({ theme }) => theme.palette.dashboard.border.variant2};
      background: ${({ theme }) => theme.palette.dashboard.background.variant2};
   }

   & > :nth-of-type(2) {
      flex: 4 1 0;
      border: 1px solid
         ${({ theme }) => theme.palette.dashboard.border.variant3};
      background: ${({ theme }) => theme.palette.dashboard.background.variant3};
      h3 {
         width: 100%;
      }
   }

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

export const BentoSubBlockContainer = styled(Box)`
   display: flex;
   flex-direction: column;
   gap: 30px;
   height: inherit;

   & > :first-of-type {
      border: 1px solid
         ${({ theme }) => theme.palette.dashboard.border.variant4};
      border-radius: 24px;
      background: linear-gradient(
         118deg,
         rgba(178, 61, 155, 0.12) 0.56%,
         rgba(154, 76, 138, 0.12) 28.61%,
         rgba(142, 40, 122, 0.15) 74.09%,
         rgba(151, 94, 140, 0.18) 108.28%
      );
   }

   & > :nth-of-type(2) {
      border: 1px solid
         ${({ theme }) => theme.palette.dashboard.border.variant2};
      border-radius: 24px;
      background: linear-gradient(
         118deg,
         rgba(253, 200, 242, 0.12) 0.56%,
         rgba(235, 138, 215, 0.12) 20.19%,
         rgba(234, 135, 214, 0.15) 74.09%,
         rgba(234, 136, 214, 0.18) 99.3%
      );
   }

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
      border: 1px solid
         ${({ theme }) => theme.palette.dashboard.border.variant5};
      background: linear-gradient(
         118deg,
         rgba(84, 71, 81, 0.12) 0.56%,
         rgba(87, 65, 83, 0.12) 28.61%,
         rgba(85, 35, 75, 0.15) 74.09%,
         rgba(75, 21, 65, 0.18) 108.28%
      );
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
