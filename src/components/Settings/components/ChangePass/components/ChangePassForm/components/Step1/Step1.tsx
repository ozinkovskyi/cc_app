import InputPasswordAdornment from '../../../../../../../common/InputPasswordAdorment'
import { checkPassword } from '../../../../../../../../store/slices/passSlice'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { FormInput } from '../../../../../../../common/FormInput'
import { DoneIco, SubmitBtn, SubmitBtnWrapper } from './styles'
import { useAppDispatch } from '../../../../../../../../hooks'
import { yupResolver } from '@hookform/resolvers/yup'
import React, { useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Typography } from '@mui/material'
import * as Yup from 'yup'

interface IFormInput {
   oldPass: string
}

interface Props {
   callback: React.Dispatch<React.SetStateAction<number>>
}

const Step1: React.FC<Props> = ({ callback }) => {
   const [showPassword, setShowPassword] = useState(false)
   const { t } = useTranslation()
   const dispatch = useAppDispatch()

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
      setValue,
      setError,
      formState: { errors, isValid, isDirty, isLoading },
      control,
   } = useForm({
      resolver: yupResolver(validationSchema),
      mode: 'onChange',
   })

   const disabledSubmitBtn = !isValid || !isDirty || isLoading

   const onSubmit: SubmitHandler<IFormInput> = useCallback(
      (data: IFormInput) => {
         if (data.oldPass) {
            dispatch(checkPassword({ password: data.oldPass }))
               .then((res: any) => {
                  if (!res?.error) {
                     callback(2)
                  } else {
                     setError('oldPass', {
                        type: 'manual',
                        message: res.payload,
                     })
                  }
               })
               .finally(() => {
                  setValue('oldPass', '')
               })
         }
      },
      [dispatch, callback, setValue]
   )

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
