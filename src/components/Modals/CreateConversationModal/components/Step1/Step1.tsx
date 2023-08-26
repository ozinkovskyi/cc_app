import {
   ConversationCreateBtn,
   ConversationInputWrapper,
   ConversationModalInput,
} from './styles'
import { getConversationsOptions } from '../../../../../store/slices/conversationSlice'
import { useAppDispatch, useAppSelector } from '../../../../../hooks'
import { IGlobalState } from '../../../../../models/storeModels'
import React, { useEffect, useCallback, useRef } from 'react'
import { yupResolver } from '@hookform/resolvers/yup'
import { useForm, Controller } from 'react-hook-form'
import { Typography } from '@mui/material'
import * as Yup from 'yup'

interface Props {
   callback: React.Dispatch<React.SetStateAction<number>>
}

interface FormFields {
   interlocutor: string
}

const validationSchema = Yup.object().shape({
   interlocutor: Yup.string().required('This field is required.'),
})

const Step1 = ({ callback }: Props) => {
   const inputRef = useRef<HTMLInputElement>(null)

   const {
      control,
      handleSubmit,
      formState: { errors, isValid, isDirty, isLoading },
      setValue,
   } = useForm<FormFields>({
      resolver: yupResolver(validationSchema),
      defaultValues: {
         interlocutor: '',
      },
   })
   const dispatch = useAppDispatch()
   const subtitle = useAppSelector(
      (state: IGlobalState) => state.modal.modalBody.children
   )
   const disabled = !isValid || !isDirty || isLoading

   const onCheck = useCallback(
      (data: any) => {
         if (data.interlocutor) {
            dispatch(getConversationsOptions(data.interlocutor))
               .then(() => callback(2))
               .finally(() => {
                  setValue('interlocutor', '')
                  // Handle additional logic if needed
               })
         }
      },
      [dispatch, callback, setValue]
   )

   useEffect(() => {
      if (inputRef.current) {
         inputRef.current.focus()
      }
   }, [])

   return (
      <form onSubmit={handleSubmit(onCheck)}>
         <Typography variant="body2">{subtitle}</Typography>
         <ConversationInputWrapper>
            <Controller
               name="interlocutor"
               control={control}
               render={({ field }) => (
                  <ConversationModalInput
                     disableUnderline
                     {...field}
                     inputRef={inputRef}
                     error={!!errors.interlocutor}
                     // helperText={
                     //    errors?.interlocutor
                     //       ? errors?.interlocutor?.message
                     //       : ''
                     // }
                  />
               )}
            />
            <ConversationCreateBtn type="submit" disabled={disabled}>
               <Typography variant="button">check</Typography>
            </ConversationCreateBtn>
         </ConversationInputWrapper>
      </form>
   )
}

export default Step1
