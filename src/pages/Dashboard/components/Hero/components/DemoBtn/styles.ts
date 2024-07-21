import { SignUpBtn as Btn } from '../../../DashboardHeader/componets/DesktopHeader/styles'
import { styled } from '@mui/system'
import { Box } from '@mui/material'
export const DemoBtnWrapper = styled(Box)`
   border-radius: 24px;
   padding: 1px;
   background-image: linear-gradient(to right, #4c5578, #d7d3f9);
   display: inline-block;
   margin: 0 0 40px 0;
`

export const DemoBtnContainer = styled(Btn)`
   border-radius: 23px;
   padding: 16px 34px;
   border: none;
   background: ${({ theme }) => theme.palette.main.background};
   margin: 0;

   &:hover {
      background-color: ${({ theme }) => theme.palette.main.background};
      border: none;
   }
`
