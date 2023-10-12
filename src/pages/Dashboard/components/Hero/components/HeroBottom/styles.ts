import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const HeroBottomContainer = styled(Box)`
   position: absolute;
   top: calc(100% - 72px);
   display: flex;
   width: 100%;
   justify-content: space-between;
   align-items: center;

   @media (max-width: 600px) {
      top: calc(100% - 60px);
   }
`
