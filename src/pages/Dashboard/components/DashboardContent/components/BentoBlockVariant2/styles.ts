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
   border: 1px solid #7a6d78;
   background: linear-gradient(
      118deg,
      rgba(137, 122, 134, 0.16) 0.56%,
      rgba(119, 90, 114, 0.16) 42.08%,
      rgba(99, 69, 93, 0.24) 74.09%,
      rgba(99, 69, 93, 0.32) 108.28%
   );

   box-shadow: 0 20px 40px 0 rgba(36, 23, 34, 0.14);
   backdrop-filter: blur(50px);
`

export const BentoBlockFirstRow = styled(Box)`
   display: flex;
   height: 360px;
   gap: 30px;

   & > :first-child {
      flex: 6 1 0;
   }

   & > :nth-child(2) {
      flex: 4 1 0;
   }
`

export const BentoSubBlockContainer = styled(Box)`
   display: flex;
   flex-direction: column;
   gap: 30px;
   height: inherit;
`

export const BentoBlockSecondRow = styled(Box)`
   box-sizing: border-box;
   margin: 30px 0 0 0;
   display: flex;
   height: 750px;
   gap: 30px;

   & > :first-child {
      flex: 4 1 0;
   }

   & > :nth-child(2) {
      flex: 6 1 0;
   }
`
