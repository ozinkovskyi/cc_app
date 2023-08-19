import AnalyticsService from '../../../../services/analyticsService'
import { useForm, Controller, SubmitHandler } from 'react-hook-form'
import { FormInput } from '../../../../components/common/FormInput'
import { selectUser } from '../../../../store/slices/userSlice'
import { IUser } from '../../../../models/storeModels/IUser'
import { UserEvents } from '../../../../models/analitycs'
import { yupResolver } from '@hookform/resolvers/yup'
import { RecoveryPassFormContainer } from './styles'
import { SubmitBtn } from '../../../SignUp/styles'
import { useAppSelector } from '../../../../hooks'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'
import * as Yup from 'yup'
import React from 'react'

interface IFormInput {
   newPass: string
   confirmNewPass: string
}

interface RecoveryPassFormParams {
   callback: React.Dispatch<React.SetStateAction<number>>
}

const RecoveryPassForm = ({ callback }: RecoveryPassFormParams) => {
   const user = useAppSelector(selectUser, shallowEqual) as IUser

   const validationSchema = Yup.object().shape({
      newPass: Yup.string()
         .min(8, 'Password must be at least 8 characters')
         .required('New Password is required')
         .matches(
            /[A-Z]/,
            'Password must contain at least one uppercase letter'
         )
         .matches(
            /[^a-zA-Z0-9]/,
            'Password must contain at least one special character'
         ),
      confirmNewPass: Yup.string()
         .oneOf([Yup.ref('newPass'), undefined], 'Passwords must match')
         .required('Confirm Password is required'),
   })

   const {
      handleSubmit,
      formState: { errors, isValid, isDirty, isLoading },
      control,
   } = useForm({
      resolver: yupResolver(validationSchema),
      mode: 'onChange',
   })

   const disabledSubmitBtn = !isValid || !isDirty || isLoading

   const onSubmit: SubmitHandler<IFormInput> = async (data: IFormInput) => {
      // ...submit logic
      AnalyticsService.track(UserEvents.RECOVERY_PASS_SUBMITTED, {})
      AnalyticsService.identify(user?.id)
      callback(2)
   }

   return (
      <RecoveryPassFormContainer>
         <Typography variant="h1">Reset Password</Typography>
         <Typography variant="body2">
            Enter your email, and we'll send a link for password reset
         </Typography>
         <form onSubmit={handleSubmit(onSubmit)}>
            <Controller
               name="newPass"
               control={control}
               defaultValue=""
               render={({ field }) => (
                  <FormInput
                     label="New Password"
                     variant="outlined"
                     type="password"
                     {...field}
                     error={!!errors?.newPass}
                     helperText={
                        errors?.newPass ? errors?.newPass?.message : ''
                     }
                  />
               )}
            />
            <Controller
               name="confirmNewPass"
               control={control}
               defaultValue=""
               render={({ field }) => (
                  <FormInput
                     label="Confirm Password"
                     variant="outlined"
                     type="password"
                     {...field}
                     error={!!errors?.confirmNewPass}
                     helperText={
                        errors?.confirmNewPass
                           ? errors?.confirmNewPass?.message
                           : ''
                     }
                  />
               )}
            />
            <SubmitBtn type="submit" disabled={disabledSubmitBtn}>
               Save New Password
            </SubmitBtn>
         </form>
      </RecoveryPassFormContainer>
   )
}

export default RecoveryPassForm
