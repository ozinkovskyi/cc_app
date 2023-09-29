import InputPasswordAdornment from '../../../../../../../common/InputPasswordAdorment'
import { selectUser } from '../../../../../../../../store/slices/userSlice'
import { IUser } from '../../../../../../../../models/storeModels/IUser'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { FormInput } from '../../../../../../../common/FormInput'
import { DoneIco, SubmitBtn, SubmitBtnWrapper } from './styles'
import { useAppSelector } from '../../../../../../../../hooks'
import { yupResolver } from '@hookform/resolvers/yup'
import { useTranslation } from 'react-i18next'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'
import React, { useState } from 'react'
import * as Yup from 'yup'

interface IFormInput {
   oldPass: string
}

interface Props {
   callback: React.Dispatch<React.SetStateAction<number>>
}

const Step1: React.FC<Props> = ({ callback }) => {
   const [showPassword, setShowPassword] = useState(false)
   const user = useAppSelector(selectUser, shallowEqual) as IUser
   const { t } = useTranslation()

   const validationSchema = Yup.object().shape({
      oldPass: Yup.string()
         .min(8, t('validation_messages.passLength', { count: 8 }))
         .required(t('validation_messages.required'))
         .matches(/[A-Z]/, t('validation_messages.passUppercase'))
         .matches(/[^a-zA-Z0-9]/, t('validation_messages.passSpecialChar')),
   })

   const handleShowPassword = () => setShowPassword((show) => !show)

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
      // AnalyticsService.track(UserEvents.RECOVERY_PASS_SUBMITTED, {})
      // AnalyticsService.identify(user?.id)
      callback(2)
   }

   return (
      <form onSubmit={handleSubmit(onSubmit)}>
         <Typography variant={'body1'}>
            To proceed, please confirm your identity by entering your current
            password{' '}
         </Typography>
         <Controller
            name="oldPass"
            control={control}
            defaultValue=""
            render={({ field }) => (
               <FormInput
                  label={'Old'}
                  variant="outlined"
                  size="small"
                  {...field}
                  error={!!errors?.oldPass}
                  helperText={errors?.oldPass ? errors?.oldPass?.message : ''}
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
         <SubmitBtnWrapper>
            <SubmitBtn type="submit" disabled={disabledSubmitBtn}>
               <DoneIco />
            </SubmitBtn>
         </SubmitBtnWrapper>
      </form>
   )
}

export default Step1
