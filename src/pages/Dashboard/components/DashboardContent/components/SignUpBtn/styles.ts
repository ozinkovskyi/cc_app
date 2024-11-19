import { SignUpBtn } from '../../../../../../components/common/Buttons'
import { device } from '../../../../../../theme'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const Button = styled(SignUpBtn)`
   border: 1px solid ${({ theme }) => theme.palette.blue.primary};
   background: ${({ theme }) => theme.palette.main.background};
   margin: 0;
   z-index: 1;

   &:before {
      content: '';
      position: absolute;
      top: -3px;
      left: -3px;
      right: -3px;
      bottom: -3px;
      z-index: -1;
      border-radius: 24px;
      background: linear-gradient(90deg, #2e303a, #4c5578, #6f7aa5);
      padding: 3px; /* Adjust padding to fit the border width */
      -webkit-mask: linear-gradient(#fff 0 0) content-box,
         linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
   }
`

export const ButtonWrapper = styled(Box)`
   display: flex;
   width: inherit;
   align-items: center;
   justify-content: center;
   margin: 40px 0 100px 0;
   z-index: 10;

   @media ${device.md.max} {
      margin: 40px 0 80px 0;
   }
`
