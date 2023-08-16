import {
   HaveAccountContainer,
   PrivacyPolicyContainer,
   RegistrationFormContainer,
   RegistrationFormHeader,
   RegistrationFormWrapper,
   SubmitBtn,
} from './styles'
import {
   InteractionEvents,
   PageNames,
   UserEvents,
} from '../../models/analitycs'
import useAnalyticsPageView from '../../hooks/Analitycs/useAnalyticsPageView'
import AnalyticsService from '../../services/analyticsService'
import { FormInput } from '../../components/common/FormInput'
import HeaderLogo from '../../components/common/HeaderLogo'
import { registerUser } from '../../store/slices/userSlice'
import { ROUTES } from '../../models/router/IRoute'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from '../../hooks'
import { Typography } from '@mui/material'
import React, { useState } from 'react'

const SignUp = () => {
   const [email, setEmail] = useState('')
   const [password, setPassword] = useState('')
   const navigate = useNavigate()
   const dispatch = useAppDispatch()
   useAnalyticsPageView(PageNames.SIGNUP)

   const handleLoginClick = () => {
      AnalyticsService.track(
         InteractionEvents.CTA_REDIRECTED_TO_LOGIN_FROM_SIGNUP_CLICKED,
         {}
      )
      navigate(ROUTES.LOGIN)
   }
   const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setEmail(e.target.value)
   }

   const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setPassword(e.target.value)
   }

   const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault()
      try {
         await dispatch(registerUser({ email, password })).unwrap()
         AnalyticsService.track(UserEvents.SIGN_UP, {})
         navigate(ROUTES.HOME)
      } catch (e) {
         console.log(e)
      }
   }

   return (
      <RegistrationFormWrapper>
         <RegistrationFormHeader>
            <HeaderLogo pageName={PageNames.SIGNUP} />
         </RegistrationFormHeader>
         <RegistrationFormContainer>
            <Typography variant="h1">Create an account</Typography>
            <form onSubmit={handleSubmit}>
               <FormInput
                  label="Email"
                  variant="outlined"
                  value={email}
                  onChange={handleEmailChange}
               />
               <FormInput
                  label="Password"
                  variant="outlined"
                  type="password"
                  value={password}
                  onChange={handlePasswordChange}
               />
               <PrivacyPolicyContainer variant="body2">
                  By signing up or logging in, you agree to our Terms of use and
                  Privacy policy
               </PrivacyPolicyContainer>

               <SubmitBtn type="submit">Create an account </SubmitBtn>
               <HaveAccountContainer variant="body2">
                  Have an account?
                  <span onClick={handleLoginClick}>Log in</span>
               </HaveAccountContainer>
            </form>
         </RegistrationFormContainer>
      </RegistrationFormWrapper>
   )
}

export default SignUp
