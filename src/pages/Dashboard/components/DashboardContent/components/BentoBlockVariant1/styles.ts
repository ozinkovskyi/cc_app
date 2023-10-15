import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const BentoBlockWrapper = styled(Box)`
   margin: 80px 0 0 0;
   box-sizing: border-box;
   display: flex;
   flex-direction: column;
`

export const BentoBlockContainer = styled(Box)`
   display: flex;
   height: inherit;
   border-radius: 24px;
   border: 1px solid ${({ theme }) => theme.palette.dashboard.border.variant1};
   box-shadow: 0 20px 40px 0 rgba(36, 23, 34, 0.14);
   backdrop-filter: blur(50px);
   background: ${({ theme }) => theme.palette.dashboard.background.variant1};
`

export const BentoBlockFirstRow = styled(Box)`
   display: flex;
   height: 440px;
   gap: 30px;

   & > :first-of-type {
      flex: 6 1 0;
   }

   & > :nth-of-type(2) {
      flex: 4 1 0;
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
   height: 440px;
   gap: 30px;

   & > :first-of-type {
      flex: 4 1 0;
   }

   & > :nth-of-type(2) {
      flex: 6 1 0;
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
