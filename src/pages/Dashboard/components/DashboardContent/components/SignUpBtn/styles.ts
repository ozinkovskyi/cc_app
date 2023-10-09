import { SignUpBtn } from '../../../../../../components/common/Buttons'
import { device } from '../../../../../../theme'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const Button = styled(SignUpBtn)`
   border: 1px solid ${({ theme }) => theme.palette.dashboard.border.variant1};
   background-color: transparent;
`

export const ButtonWrapper = styled(Box)`
   display: flex;
   width: inherit;
   align-items: center;
   justify-content: center;
   margin: 40px 0 100px 0;

   @media ${device.md.max} {
      margin: 40px 0 80px 0;
   }
`
