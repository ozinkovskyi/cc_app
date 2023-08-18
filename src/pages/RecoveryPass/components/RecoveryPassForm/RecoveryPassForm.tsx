import AnalyticsService from '../../../../services/analyticsService'
import { FormInput } from '../../../../components/common/FormInput'
import { selectUser } from '../../../../store/slices/userSlice'
import { IUser } from '../../../../models/storeModels/IUser'
import { UserEvents } from '../../../../models/analitycs'
import { RecoveryPassFormContainer } from './styles'
import { SubmitBtn } from '../../../SignUp/styles'
import { useAppSelector } from '../../../../hooks'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'
import React, { useState } from 'react'

interface RecoveryPassFormParams {
   callback: React.Dispatch<React.SetStateAction<number>>
}

const RecoveryPassForm = ({ callback }: RecoveryPassFormParams) => {
   const [confirmNewPass, setConfirmNewPass] = useState('')
   const [newPass, setNewPass] = useState('')
   const user = useAppSelector(selectUser, shallowEqual) as IUser

   const handleChangeNewPass = (e: React.ChangeEvent<HTMLInputElement>) => {
      setNewPass(e.target.value)
   }
   const handleChangeConfirmNewPass = (
      e: React.ChangeEvent<HTMLInputElement>
   ) => {
      setConfirmNewPass(e.target.value)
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
      AnalyticsService.track(UserEvents.RECOVERY_PASS_SUBMITTED, {})
      AnalyticsService.identify(user?.id)
      console.log('test')
      callback(2)
   }

   return (
      <RecoveryPassFormContainer>
         <Typography variant="h1">Reset password</Typography>
         <Typography variant="body2">
            Enter your email, and we'll send a link for password reset
         </Typography>
         <form onSubmit={handleSubmit}>
            <FormInput
               label="New Password"
               variant="outlined"
               type="password"
               value={newPass}
               onChange={handleChangeNewPass}
            />
            <FormInput
               label="Confirm Password"
               variant="outlined"
               type="password"
               value={confirmNewPass}
               onChange={handleChangeConfirmNewPass}
            />
            <SubmitBtn type="submit">Save New Password</SubmitBtn>
         </form>
      </RecoveryPassFormContainer>
   )
}

export default RecoveryPassForm
