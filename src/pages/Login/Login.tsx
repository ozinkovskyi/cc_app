import {
   ForgotPasswordContainer,
   HowToBeyondContainer,
   LoginFormHeader,
   LoginFormWrapper,
   SubmitBtn,
   LoginFormContainer,
} from './styles'
import useAnalyticsPageView from '../../hooks/Analitycs/AnalitycsPageView'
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

   const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault()
      try {
         await dispatch(loginUser({ email, password })).unwrap()
         navigate(ROUTES.HOME)
      } catch (e) {
         console.log(e)
      }
   }

   const handleSignUpClick = () => {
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
               <ForgotPasswordContainer variant="body2">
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
