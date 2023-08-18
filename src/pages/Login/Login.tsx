import {
   ForgotPasswordContainer,
   HowToBeyondContainer,
   LoginFormHeader,
   LoginFormWrapper,
   SubmitBtn,
   LoginFormContainer,
} from './styles'
import {
   InteractionEvents,
   PageNames,
   UserEvents,
} from '../../models/analitycs'
import useAnalyticsPageView from '../../hooks/Analitycs/useAnalyticsPageView'
import { loginUser, selectUser } from '../../store/slices/userSlice'
import AnalyticsService from '../../services/analyticsService'
import { FormInput } from '../../components/common/FormInput'
import { useAppDispatch, useAppSelector } from '../../hooks'
import HeaderLogo from '../../components/common/HeaderLogo'
import { IUser } from '../../models/storeModels/IUser'
import { ROUTES } from '../../models/router/IRoute'
import { useNavigate } from 'react-router-dom'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'
import React, { useState } from 'react'

const Login = () => {
   const [email, setEmail] = useState('')
   const [password, setPassword] = useState('')
   const user = useAppSelector(selectUser, shallowEqual) as IUser
   const dispatch = useAppDispatch()
   const navigate = useNavigate()
   useAnalyticsPageView(PageNames.LOGIN)

   const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setEmail(e.target.value)
   }

   const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setPassword(e.target.value)
   }

   const handleForgotPassClick = () => {
      AnalyticsService.track(InteractionEvents.FORGOT_PASS_BTN_CLICKED, {})
      navigate(ROUTES.FORGOT_PASS)
   }

   const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault()
      try {
         await dispatch(loginUser({ email, password })).unwrap()
         AnalyticsService.track(UserEvents.LOGIN, {
            user_id: user?.id,
            user_email: user?.email,
            user_is_activated: user?.isActivated,
         })
         AnalyticsService.identify(user?.id)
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
            <HeaderLogo pageName={PageNames.LOGIN} />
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
