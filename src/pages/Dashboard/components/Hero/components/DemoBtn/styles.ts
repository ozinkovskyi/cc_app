import { SignUpBtn as Btn } from '../../../DashboardHeader/componets/DesktopHeader/styles'
import { styled } from '@mui/system'
import { Box } from '@mui/material'
export const DemoBtnWrapper = styled(Box)`
   border-radius: 24px;
   padding: 1px;
   background-image: linear-gradient(
      to right,
      #7a6d78,
      #e293d2,
      #745c6f,
      #613157,
      #f5a8e6
   );
   display: inline-block;
   margin: 0 0 40px 0;
`

export const DemoBtnContainer = styled(Btn)`
   border-radius: 23px;
   padding: 16px 34px;
   border: none;
   background: #231b21;
   margin: 0;

   &:hover {
      background-color: #231b21;
      border: none;
   }
`
