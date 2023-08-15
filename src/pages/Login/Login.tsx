import {
   ForgotPasswordContainer,
   HowToBeyondContainer,
   LoginFormHeader,
   LoginFormWrapper,
   SubmitBtn,
   LoginFormContainer,
} from './styles'
import useAnalyticsPageView from '../../hooks/Analitycs/AnalitycsPageView'
import { InteractionEvents, UserEvents } from '../../models/analitycs'
import AnalyticsService from '../../services/analyticsService'
import { FormInput } from '../../components/common/FormInput'
import HeaderLogo from '../../components/common/HeaderLogo'
import { loginUser } from '../../store/slices/userSlice'
import { ROUTES } from '../../models/router/IRoute'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from '../../hooks'
import { Typography } from '@mui/material'
import React, { useState } from 'react'

const Login = () => {
   const [email, setEmail] = useState('')
   const [password, setPassword] = useState('')
   const dispatch = useAppDispatch()
   const navigate = useNavigate()
   useAnalyticsPageView()

   const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setEmail(e.target.value)
   }

   const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setPassword(e.target.value)
   }

   const handleForgotPassClick = () => {
      AnalyticsService.track(InteractionEvents.FORGOT_PASS_BTN_CLICKED, {})
   }

   const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault()
      try {
         await dispatch(loginUser({ email, password })).unwrap()
         AnalyticsService.track(UserEvents.LOGIN, {})
         navigate(ROUTES.HOME)
      } catch (e) {
         console.log(e)
      }
   }

   const handleSignUpClick = () => {
      AnalyticsService.track(
         InteractionEvents.CTA_REDIRECTED_TO_SIGNUP_FROM_LOGIN_CLICKED,
         {}
      )
      navigate(ROUTES.SIGNUP)
   }

   return (
      <LoginFormWrapper>
         <LoginFormHeader>
            <HeaderLogo />
         </LoginFormHeader>
         <LoginFormContainer>
            <Typography variant="h1">Sing in</Typography>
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
               <ForgotPasswordContainer
                  variant="body2"
                  onClick={handleForgotPassClick}
               >
                  Forgot your password?
               </ForgotPasswordContainer>

               <SubmitBtn type="submit">Log in </SubmitBtn>
               <HowToBeyondContainer variant="body2">
                  How to Beyond?
                  <span onClick={handleSignUpClick}>Create an account</span>
               </HowToBeyondContainer>
            </form>
         </LoginFormContainer>
      </LoginFormWrapper>
   )
}

export default Login
