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
import InputPasswordAdornment from '../../components/common/InputPasswordAdorment'
import useAnalyticsPageView from '../../hooks/Analitycs/useAnalyticsPageView'
import { loginUser, selectUser } from '../../store/slices/userSlice'
import { useForm, Controller, SubmitHandler } from 'react-hook-form'
import AnalyticsService from '../../services/analyticsService'
import { fetchProfile } from '../../store/slices/profileSlice'
import { FormInput } from '../../components/common/FormInput'
import { useAppDispatch, useAppSelector } from '../../hooks'
import HeaderLogo from '../../components/common/HeaderLogo'
import { IUser } from '../../models/storeModels/IUser'
import { yupResolver } from '@hookform/resolvers/yup'
import { ROUTES } from '../../models/router/IRoute'
import { useNavigate } from 'react-router-dom'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'
import React, { useState } from 'react'
import * as Yup from 'yup'
interface IFormInput {
   email: string
   password: string
}

const Login = () => {
   const [showPassword, setShowPassword] = useState(false)
   const user = useAppSelector(selectUser, shallowEqual) as IUser
   const dispatch = useAppDispatch()
   const navigate = useNavigate()
   useAnalyticsPageView(PageNames.LOGIN)

   const validationSchema = Yup.object().shape({
      email: Yup.string()
         .email('Invalid email format')
         .required('Email is required'),
      password: Yup.string()
         .min(8, 'Password must be at least 8 characters')
         .required('Password is required'),
   })

   const {
      handleSubmit,
      reset,
      setError,
      formState: { errors, isValid, isDirty, isLoading },
      control,
   } = useForm({
      resolver: yupResolver(validationSchema),
      mode: 'onBlur',
   })
   const disabledSubmitBtn = !isValid || !isDirty || isLoading

   const handleShowPassword = () => setShowPassword((show) => !show)

   const handleForgotPassClick = () => {
      AnalyticsService.track(InteractionEvents.FORGOT_PASS_BTN_CLICKED, {})
      navigate(ROUTES.FORGOT_PASS)
   }

   const onSubmit: SubmitHandler<IFormInput> = async (data: IFormInput) => {
      try {
         const { email, password } = data
         await dispatch(loginUser({ email, password })).unwrap()
         reset()
         await dispatch(fetchProfile())
         AnalyticsService.track(UserEvents.LOGIN, {
            user_id: user?.id,
            user_email: user?.email,
            user_is_activated: user?.isActivated,
         })
         AnalyticsService.identify(user?.id)
         navigate(ROUTES.HOME)
      } catch (e) {
         console.log(e)
         setError('password', {
            type: 'manual',
            message: 'Failed to login. Please check your credentials.',
         })
         setError('email', {
            type: 'manual',
            message: '',
         })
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
            <form onSubmit={handleSubmit(onSubmit)}>
               <Controller
                  name="email"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                     <FormInput
                        label="Email"
                        variant="outlined"
                        {...field}
                        error={!!errors?.email}
                        helperText={errors?.email ? errors?.email?.message : ''}
                     />
                  )}
               />
               <Controller
                  name="password"
                  control={control}
                  defaultValue=""
                  render={({ field }) => (
                     <FormInput
                        label="Password"
                        variant="outlined"
                        {...field}
                        error={!!errors?.password}
                        helperText={
                           errors?.password ? errors?.password?.message : ''
                        }
                        type={showPassword ? 'text' : 'password'}
                        InputProps={{
                           endAdornment: (
                              <InputPasswordAdornment
                                 onClick={handleShowPassword}
                                 isOpen={showPassword}
                              />
                           ),
                        }}
                     />
                  )}
               />
               <ForgotPasswordContainer
                  variant="body2"
                  onClick={handleForgotPassClick}
               >
                  Forgot your password?
               </ForgotPasswordContainer>

               <SubmitBtn type="submit" disabled={disabledSubmitBtn}>
                  Log in
               </SubmitBtn>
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
