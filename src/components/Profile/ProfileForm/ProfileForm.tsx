import {
   ProfileAvatarContainer,
   ProfileBtn,
   ProfileBtnWrapper,
   ProfileFormContainer,
   ProfileFormDescriptionContainer,
   UploadPhotoIco,
} from './styles'
import {
   selectProfile,
   updateProfile,
} from '../../../store/slices/profileSlice'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import { yupResolver } from '@hookform/resolvers/yup'
import { Controller, useForm } from 'react-hook-form'
import React, { useCallback, useEffect } from 'react'
import { FormInput } from '../../common/FormInput'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'
import * as Yup from 'yup'

interface FormFields {
   username: string
   bio: string
}

const validationSchema = Yup.object({
   username: Yup.string().max(30, 'Name can be at most 30 characters.'),
   bio: Yup.string(),
})

const ProfileForm: React.FC = () => {
   const dispatch = useAppDispatch()
   const { username, bio } = useAppSelector(selectProfile, shallowEqual)
   const {
      control,
      handleSubmit,
      formState: { errors, isValid, isDirty, isLoading },
      setError,
      setValue,
   } = useForm<FormFields>({
      resolver: yupResolver(validationSchema) as any,
      mode: 'onChange',
      defaultValues: {
         username: '',
         bio: '',
      },
   })

   useEffect(() => {
      setValue('username', username || '')
      setValue('bio', bio || '')
   }, [username, bio])

   const disabled = !isValid || !isDirty || isLoading

   const onSubmit = useCallback(
      async (formData: FormFields) => {
         try {
            await dispatch(updateProfile(formData))
         } catch (e: any) {
            setError('username', {
               type: 'manual',
               message: e.message,
            })
            setError('bio', {
               type: 'manual',
               message: e.message,
            })
            console.error(e)
         }
      },
      [dispatch, setError]
   )

   return (
      <form onSubmit={handleSubmit(onSubmit)}>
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
                     placeholder="Name"
                     label="Name"
                     error={!!errors.username}
                     helperText={errors.username?.message || ''}
                     multiline
                     maxRows={2}
                     size="small"
                  />
               )}
            />
            <Controller
               name="bio"
               control={control}
               render={({ field }) => (
                  <FormInput
                     {...field}
                     placeholder="Bio"
                     label="Bio (optional)"
                     error={!!errors.bio}
                     helperText={errors.bio?.message || ''}
                     multiline
                     size="small"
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
               <Typography variant="body2">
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
