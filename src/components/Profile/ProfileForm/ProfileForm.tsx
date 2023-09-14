import {
   ProfileAvatarContainer,
   ProfileBtn,
   ProfileBtnWrapper,
   ProfileFormContainer,
   ProfileFormDescriptionContainer,
   UploadPhotoIco,
} from './styles'
import { getProfile } from '../../../services/api/profileApi'
import { yupResolver } from '@hookform/resolvers/yup'
import { Controller, useForm } from 'react-hook-form'
import { FormInput } from '../../common/FormInput'
import { useAppDispatch } from '../../../hooks'
import { Typography } from '@mui/material'
import * as Yup from 'yup'
import React from 'react'

interface FormFields {
   username: string
   bio: string
}

const validationSchema = Yup.object().shape({
   title: Yup.string().max(30, 'Name can be at most 30 characters.'),
   description: Yup.string(),
})

const ProfileForm: React.FC = () => {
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
         username: '',
         bio: '',
      },
   })
   const dispatch = useAppDispatch()
   const disabled = !isValid || !isDirty || isLoading

   // const onCheck = useCallback(
   //    async ({ title, description }: any) => {
   //       if (description && title) {
   //          await sendReport(title, description)
   //             .catch((e) => {
   //                setError('title', {
   //                   type: 'manual',
   //                   message: e.message,
   //                })
   //                setError('description', {
   //                   type: 'manual',
   //                   message: e.message,
   //                })
   //                console.error(e)
   //             })
   //             .finally(() => {
   //                setValue('title', '')
   //                setValue('description', '')
   //             })
   //       }
   //    },
   //    [dispatch, setValue]
   // )

   return (
      // <form onSubmit={handleSubmit(onCheck)}>
      <form>
         <ProfileFormContainer>
            <ProfileAvatarContainer>
               <UploadPhotoIco />
            </ProfileAvatarContainer>
            <Controller
               name="username"
               control={control}
               render={({ field }) => (
                  <FormInput
                     {...field}
                     placeholder={'Name'}
                     label={'Name'}
                     error={!!errors.username}
                     helperText={
                        errors?.username ? errors?.username?.message : ''
                     }
                     multiline
                     maxRows={2}
                     size={'small'}
                  />
               )}
            />
            <Controller
               name="bio"
               control={control}
               render={({ field }) => (
                  <FormInput
                     {...field}
                     placeholder={'Bio'}
                     label={'Bio (optional)'}
                     error={!!errors.bio}
                     helperText={errors?.bio ? errors?.bio?.message : ''}
                     multiline
                     size={'small'}
                     maxRows={4}
                  />
               )}
            />

            <ProfileBtnWrapper>
               <ProfileBtn type="submit" disabled={disabled}>
                  <Typography variant="button">update</Typography>
               </ProfileBtn>
            </ProfileBtnWrapper>
            <ProfileFormDescriptionContainer>
               <Typography variant={'body2'}>
                  Within your bio, kindly share what you'd like your
                  conversation partner to learn about you. This will aid in
                  delivering responses that are better tailored and more precise
                  to your needs.
               </Typography>
            </ProfileFormDescriptionContainer>
         </ProfileFormContainer>
      </form>
   )
}

export default ProfileForm
