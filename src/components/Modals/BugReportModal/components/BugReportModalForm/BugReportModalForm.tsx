import {
   BugReportBtn,
   BugReportBtnWrapper,
   BugReportInputWrapper,
} from './styles'
import { useAppDispatch, useAppSelector } from '../../../../../hooks'
import { sendReport } from '../../../../../services/api/userApi'
import { IGlobalState } from '../../../../../models/storeModels'
import React, { useCallback, useEffect, useRef } from 'react'
import { FormInput } from '../../../../common/FormInput'
import { yupResolver } from '@hookform/resolvers/yup'
import { Controller, useForm } from 'react-hook-form'
import { Typography } from '@mui/material'
import * as Yup from 'yup'

interface FormFields {
   description: string
}

const validationSchema = Yup.object().shape({
   description: Yup.string().required('This field is required.'),
})

const BugReportModalForm: React.FC = () => {
   const inputRef = useRef<HTMLInputElement>(null)

   const {
      control,
      handleSubmit,
      formState: { errors, isValid, isDirty, isLoading },
      setValue,
      setError,
   } = useForm<FormFields>({
      resolver: yupResolver(validationSchema) as any,
      mode: 'onChange',
      defaultValues: {
         description: '',
      },
   })
   const dispatch = useAppDispatch()
   const subtitle = useAppSelector(
      (state: IGlobalState) => state.modal.modalBody.children
   )
   const disabled = !isValid || !isDirty || isLoading

   const onCheck = useCallback(
      async ({ description }: any) => {
         if (description) {
            await sendReport(description)
               .catch((e) => {
                  setError('description', {
                     type: 'manual',
                     message: e.message,
                  })
                  console.error(e)
               })
               .finally(() => {
                  setValue('description', '')
               })
         }
      },
      [dispatch, setValue]
   )

   useEffect(() => {
      if (inputRef.current) {
         inputRef.current.focus()
      }
   }, [])

   return (
      <form onSubmit={handleSubmit(onCheck)}>
         <Typography variant="body2">{subtitle}</Typography>
         <BugReportInputWrapper>
            <Controller
               name="description"
               control={control}
               render={({ field }) => (
                  <FormInput
                     {...field}
                     placeholder={'Type here'}
                     label={'description'}
                     inputRef={inputRef}
                     error={!!errors.description}
                     helperText={
                        errors?.description ? errors?.description?.message : ''
                     }
                  />
               )}
            />

            <BugReportBtnWrapper>
               <BugReportBtn type="submit" disabled={disabled}>
                  <Typography variant="button">send</Typography>
               </BugReportBtn>
            </BugReportBtnWrapper>
         </BugReportInputWrapper>
      </form>
   )
}

export default BugReportModalForm
