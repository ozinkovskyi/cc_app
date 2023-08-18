import { InteractionEvents, UserEvents } from '../../../../models/analitycs'
import AnalyticsService from '../../../../services/analyticsService'
import { FormInput } from '../../../../components/common/FormInput'
import { selectUser } from '../../../../store/slices/userSlice'
import { IUser } from '../../../../models/storeModels/IUser'
import { SubmitBtn } from '../../../SignUp/styles'
import { useAppSelector } from '../../../../hooks'
import { ForgotPassFormContainer } from './styles'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'
import React, { useState } from 'react'

interface ForgotPassFormParams {
   callback: React.Dispatch<React.SetStateAction<number>>
}

const ForgotPassForm = ({ callback }: ForgotPassFormParams) => {
   const [email, setEmail] = useState('')
   const user = useAppSelector(selectUser, shallowEqual) as IUser

   const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setEmail(e.target.value)
   }

   const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault()
      // try {
      //    await dispatch(registerUser({ email, password })).unwrap()
      //    AnalyticsService.track(UserEvents.SIGN_UP, {
      //       user_id: user?.id,
      //       user_email: user?.email,
      //       user_is_activated: user?.isActivated,
      //    })
      //    AnalyticsService.identify(user?.id)
      // } catch (e) {
      //    console.log(e)
      // }
      AnalyticsService.track(UserEvents.FORGOT_PASS_SUBMITTED, {})
      AnalyticsService.identify(user?.id)
      console.log('test')
      callback(2)
   }

   return (
      <ForgotPassFormContainer>
         <Typography variant="h1">Reset password</Typography>
         <Typography variant="body2">
            Enter your email, and we'll send a link for password reset
         </Typography>
         <form onSubmit={handleSubmit}>
            <FormInput
               label="Email"
               variant="outlined"
               value={email}
               onChange={handleEmailChange}
            />
            <SubmitBtn type="submit">Send link</SubmitBtn>
         </form>
      </ForgotPassFormContainer>
   )
}

export default ForgotPassForm
