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
import { useTranslation } from 'react-i18next'
import { Typography } from '@mui/material'
import * as Yup from 'yup'

interface FormFields {
   title: string
   description: string
}

interface Props {
   callback: React.Dispatch<React.SetStateAction<number>>
}

const BugReportModalForm: React.FC<Props> = ({ callback }) => {
   const inputRef = useRef<HTMLInputElement>(null)
   const { t } = useTranslation()

   const validationSchema = Yup.object().shape({
      title: Yup.string()
         .max(80, t('validation_messages.titleMaxLength', { count: 80 }))
         .required(t('validation_messages.required')),
      description: Yup.string().required(t('validation_messages.required')),
   })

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
         title: '',
         description: '',
      },
   })
   const dispatch = useAppDispatch()
   const subtitle = useAppSelector(
      (state: IGlobalState) => state.modal.modalBody.children
   )
   const disabled = !isValid || !isDirty || isLoading

   const onCheck = useCallback(
      async ({ title, description }: any) => {
         if (description && title) {
            await sendReport(title, description)
               .then(() => callback(2))
               .catch((e) => {
                  setError('title', {
                     type: 'manual',
                     message: e.message,
                  })
                  setError('description', {
                     type: 'manual',
                     message: e.message,
                  })
                  console.error(e)
               })
               .finally(() => {
                  setValue('title', '')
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
               name="title"
               control={control}
               render={({ field }) => (
                  <FormInput
                     {...field}
                     placeholder={t('modals.report_bug.title_placeholder')}
                     label={t('common.title')}
                     inputRef={inputRef}
                     error={!!errors.title}
                     helperText={errors?.title ? errors?.title?.message : ''}
                     multiline
                     size={'small'}
                     maxRows={2}
                  />
               )}
            />
            <Controller
               name="description"
               control={control}
               render={({ field }) => (
                  <FormInput
                     {...field}
                     placeholder={t('modals.report_bug.subtitle_placeholder')}
                     label={t('common.description')}
                     inputRef={inputRef}
                     error={!!errors.description}
                     helperText={
                        errors?.description ? errors?.description?.message : ''
                     }
                     multiline
                     size={'small'}
                     maxRows={4}
                  />
               )}
            />

            <BugReportBtnWrapper>
               <BugReportBtn type="submit" disabled={disabled}>
                  <Typography variant="button">{t('common.send')}</Typography>
               </BugReportBtn>
            </BugReportBtnWrapper>
         </BugReportInputWrapper>
      </form>
   )
}

export default BugReportModalForm
