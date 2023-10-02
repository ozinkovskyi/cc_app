import {
   changePassword,
   selectIsMatched,
} from '../../../../../../../../store/slices/passSlice'
import InputPasswordAdornment from '../../../../../../../common/InputPasswordAdorment'
import { toggleChangePass } from '../../../../../../../../store/slices/settingsSlice'
import { useAppDispatch, useAppSelector } from '../../../../../../../../hooks'
import { DoneIco, SubmitBtn, SubmitBtnWrapper } from '../Step1/styles'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { FormInput } from '../../../../../../../common/FormInput'
import { yupResolver } from '@hookform/resolvers/yup'
import { useTranslation } from 'react-i18next'
import { shallowEqual } from 'react-redux'
import React, { useState } from 'react'
import * as Yup from 'yup'

interface IFormProps {
   newPass: string
   confirmNewPass: string
   hint?: string
}

const Step2: React.FC = () => {
   const [showNewPassword, setShowNewPassword] = useState(false)
   const [showConfirmPassword, setShowConfirmPassword] = useState(false)
   const isChecked: boolean = useAppSelector(selectIsMatched, shallowEqual)
   const { t } = useTranslation()
   const dispatch = useAppDispatch()

   const validationSchema = Yup.object().shape({
      newPass: Yup.string()
         .min(8, t('validation_messages.passLength', { count: 8 }))
         .required(t('validation_messages.required'))
         .matches(/[A-Z]/, t('validation_messages.passUppercase'))
         .matches(/[^a-zA-Z0-9]/, t('validation_messages.passSpecialChar')),
      confirmNewPass: Yup.string()
         .oneOf(
            [Yup.ref('newPass'), undefined],
            t('validation_messages.matchPass')
         )
         .required(t('validation_messages.confirmPass')),
      hint: Yup.string(),
   })

   const handleShowPassword = () => setShowNewPassword((show) => !show)
   const handleShowConfirmPassword = () =>
      setShowConfirmPassword((show) => !show)

   const {
      handleSubmit,
      reset,
      formState: { errors, isValid, isDirty, isLoading },
      control,
   } = useForm({
      resolver: yupResolver(validationSchema),
      mode: 'onChange',
   })

   const disabledSubmitBtn = !isValid || !isDirty || isLoading

   const onSubmit: SubmitHandler<IFormProps> = async (data: IFormProps) => {
      if (isChecked) {
         dispatch(changePassword({ password: data.newPass, hint: data.hint }))
            .then((res: any) => {
               res.payload.success && dispatch(toggleChangePass(false))
            })
            .finally(() => {
               reset()
            })
      }
   }

   return (
      <form onSubmit={handleSubmit(onSubmit)}>
         <Controller
            name="newPass"
            control={control}
            defaultValue=""
            render={({ field }) => (
               <FormInput
                  label={'New'}
                  variant="outlined"
                  size="small"
                  type={showNewPassword ? 'text' : 'password'}
                  {...field}
                  error={!!errors?.newPass}
                  helperText={errors?.newPass ? errors?.newPass?.message : ''}
                  InputProps={{
                     endAdornment: (
                        <InputPasswordAdornment
                           onClick={handleShowPassword}
                           isOpen={showNewPassword}
                        />
                     ),
                  }}
               />
            )}
         />
         <Controller
            name="confirmNewPass"
            control={control}
            defaultValue=""
            render={({ field }) => (
               <FormInput
                  label={'Confirm'}
                  variant="outlined"
                  size="small"
                  type={showConfirmPassword ? 'text' : 'password'}
                  {...field}
                  error={!!errors?.confirmNewPass}
                  helperText={
                     errors?.confirmNewPass
                        ? errors?.confirmNewPass?.message
                        : ''
                  }
                  InputProps={{
                     endAdornment: (
                        <InputPasswordAdornment
                           onClick={handleShowConfirmPassword}
                           isOpen={showConfirmPassword}
                        />
                     ),
                  }}
               />
            )}
         />
         <Controller
            name="hint"
            control={control}
            defaultValue=""
            render={({ field }) => (
               <FormInput
                  label={'Hint (optional)'}
                  variant="outlined"
                  size="small"
                  type={'text'}
                  {...field}
                  error={!!errors?.hint}
                  helperText={errors?.hint ? errors?.hint?.message : ''}
               />
            )}
         />
         <SubmitBtnWrapper>
            <SubmitBtn disabled={disabledSubmitBtn} type="submit">
               <DoneIco />
            </SubmitBtn>
         </SubmitBtnWrapper>
      </form>
   )
}

export default Step2
