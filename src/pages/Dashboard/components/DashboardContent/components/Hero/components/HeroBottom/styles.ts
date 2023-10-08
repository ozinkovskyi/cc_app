import { device } from '../../../../../../../../theme'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const HeroBottomContainer = styled(Box)`
   position: absolute;
   top: calc(100% - 80px);
   display: flex;
   width: 100%;
   justify-content: space-between;
   align-items: center;

   @media ${device.md.max} {
      top: calc(100% - 70px);
   }

   @media (max-width: 600px) {
      top: calc(100% - 60px);
   }
`
