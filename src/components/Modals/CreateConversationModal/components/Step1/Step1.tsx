import {
   ConversationCreateBtn,
   ConversationCreateBtnWrapper,
   ConversationInputWrapper,
   DescriptionHintContainer,
} from './styles'
import { getConversationsOptions } from '../../../../../store/slices/conversationSlice'
import { useAppDispatch, useAppSelector } from '../../../../../hooks'
import { IGlobalState } from '../../../../../models/storeModels'
import React, { useCallback, useEffect, useRef } from 'react'
import { FormInput } from '../../../../common/FormInput'
import { yupResolver } from '@hookform/resolvers/yup'
import { Controller, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Typography } from '@mui/material'
import * as Yup from 'yup'

interface Props {
   callback: React.Dispatch<React.SetStateAction<number>>
   setError: React.Dispatch<React.SetStateAction<string | null>>
}

interface FormFields {
   name: string
   description?: string
}

const validationSchema = Yup.object().shape({
   name: Yup.string()
      .required('This field is required.')
      .matches(/^[A-Za-zА-Яа-я\s]+$/, 'Only letters are allowed.'),
   description: Yup.string(),
})

const Step1: React.FC<Props> = ({ callback, setError }: Props) => {
   const userLanguage = localStorage.getItem('i18nextLng')
   const inputRef = useRef<HTMLInputElement>(null)
   const { t } = useTranslation()
   const {
      control,
      handleSubmit,
      formState: { errors, isValid, isDirty, isLoading },
      setValue,
   } = useForm<FormFields>({
      resolver: yupResolver(validationSchema) as any,
      mode: 'onChange',
      defaultValues: {
         name: '',
         description: '',
      },
   })
   const dispatch = useAppDispatch()
   const subtitle = useAppSelector(
      (state: IGlobalState) => state.modal.modalBody.children,
   )
   const disabled = !isValid || !isDirty || isLoading

   const onCheck = useCallback(
      (data: any) => {
         if (data.name) {
            dispatch(getConversationsOptions({ ...data, userLanguage }))
               .then((res: any) => {
                  res?.error && setError(res.payload)
                  callback(2)
               })
               .finally(() => {
                  setValue('name', '')
                  setValue('description', '')
               })
         }
      },
      [dispatch, callback, setValue],
   )

   useEffect(() => {
      if (inputRef.current) {
         inputRef.current.focus()
      }
   }, [])

   return (
      <form onSubmit={handleSubmit(onCheck)}>
         <Typography variant='body1'>{subtitle}</Typography>
         <ConversationInputWrapper>
            <Controller
               name='name'
               control={control}
               render={({ field }) => (
                  <FormInput
                     {...field}
                     required
                     placeholder={t('common.name')}
                     label={t('common.name')}
                     inputRef={inputRef}
                     error={!!errors.name}
                     helperText={errors?.name ? errors?.name?.message : ''}
                     size={'small'}
                  />
               )}
            />
            <Controller
               name='description'
               control={control}
               render={({ field }) => (
                  <FormInput
                     {...field}
                     placeholder={t('common.description_optional')}
                     label={t('common.description_optional')}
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
            <DescriptionHintContainer>
               <Typography variant='body2' sx={{ fontSize: '12px' }}>
                  {t('modals.create_interlocutor.description_hint')}
               </Typography>
            </DescriptionHintContainer>
            <ConversationCreateBtnWrapper>
               <ConversationCreateBtn type='submit' disabled={disabled}>
                  <Typography variant='button'>{t('common.check')}</Typography>
               </ConversationCreateBtn>
            </ConversationCreateBtnWrapper>
         </ConversationInputWrapper>
      </form>
   )
}

export default Step1
