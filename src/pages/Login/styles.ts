import { SignUpBtn } from '../../components/common/Buttons'
import { PrivacyPolicyContainer } from '../SignUp/styles'
import { device } from '../../theme'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const LoginFormWrapper = styled(Box)`
   cursor: default;
   display: flex;
   flex-direction: column;
   align-items: flex-end;
   gap: 16px;
   width: 100%;
   padding: 20px 122px 40px 122px;

   @media ${device.md.max} {
      padding: 20px 40px;
      align-items: center;
   }
   @media (max-width: 600px) {
      padding: 20px;
   }
`
export const LoginFormHeader = styled(Box)`
   display: flex;
   align-items: center;
   justify-content: flex-start;
   width: 100%;
`

export const LoginFormContainer = styled(Box)`
   display: flex;
   flex-direction: column;
   align-items: center;
   justify-content: center;
   width: 378px;
   margin: 0 50px;
   height: 100%;
   box-sizing: border-box;

   form {
      margin: 80px 0 0 0;
      width: inherit;
      display: flex;
      flex-direction: column;
   }

   @media (max-width: 600px) {
      width: 100%;
   }
`

export const SubmitBtn = styled(SignUpBtn)`
   width: 100%;
`
export const ForgotPasswordContainer = styled(PrivacyPolicyContainer)`
   text-align: center;
   margin: 32px 0;
   cursor: pointer;

   &:hover {
      color: ${({ theme }) => theme.palette.white.primary};
   }
`

export const HowToBeyondContainer = styled(PrivacyPolicyContainer)`
   font-weight: 700;

   span {
      margin: 0 4px;
      cursor: pointer;
      color: ${({ theme }) => theme.palette.white.primary};
   }
`
