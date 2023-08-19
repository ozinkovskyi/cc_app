import AnalyticsService from '../../../../services/analyticsService'
import { useForm, Controller, SubmitHandler } from 'react-hook-form'
import { FormInput } from '../../../../components/common/FormInput'
import { selectUser } from '../../../../store/slices/userSlice'
import { IUser } from '../../../../models/storeModels/IUser'
import { UserEvents } from '../../../../models/analitycs'
import { yupResolver } from '@hookform/resolvers/yup'
import { SubmitBtn } from '../../../SignUp/styles'
import { useAppSelector } from '../../../../hooks'
import { ForgotPassFormContainer } from './styles'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'
import * as Yup from 'yup'
import React from 'react'

interface ForgotPassFormParams {
   callback: React.Dispatch<React.SetStateAction<number>>
}

interface IFormInput {
   email: string
}

const validationSchema = Yup.object().shape({
   email: Yup.string()
      .email('Invalid email format')
      .required('Email is required'),
})

const ForgotPassForm = ({ callback }: ForgotPassFormParams) => {
   const user = useAppSelector(selectUser, shallowEqual) as IUser

   const {
      handleSubmit,
      control,
      formState: { errors, isValid, isDirty, isLoading },
   } = useForm<IFormInput>({
      resolver: yupResolver(validationSchema),
      mode: 'onChange',
   })

   const disabledSubmitBtn = !isValid || !isDirty || isLoading

   const onSubmit: SubmitHandler<IFormInput> = async (data: IFormInput) => {
      try {
         const { email } = data
         // Logic for handling password reset
         // await dispatch(...)
         AnalyticsService.track(UserEvents.FORGOT_PASS_SUBMITTED, {})
         AnalyticsService.identify(user?.id)
         callback(2)
      } catch (e) {
         console.log(e)
      }
   }

   return (
      <ForgotPassFormContainer>
         <Typography variant="h1">Reset password</Typography>
         <Typography variant="body2">
            Enter your email, and we'll send a link for password reset
         </Typography>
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
            <SubmitBtn type="submit" disabled={disabledSubmitBtn}>
               Send link
            </SubmitBtn>
         </form>
      </ForgotPassFormContainer>
   )
}

export default ForgotPassForm
