import {
   ProfileAvatarContainer,
   ProfileAvatarWrapper,
   UploadAvatarBtn,
   UploadPhotoIco,
} from './styles'
import React, { useEffect, useState } from 'react'

import { uploadAvatar } from '../../../../services/api/profileApi'
import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import * as Yup from 'yup'

const FILE_SIZE = 5 * 1024 * 1024 // 5MB
const SUPPORTED_FORMATS = ['image/jpg', 'image/jpeg', 'image/png', 'image/gif']

interface IFormInput {
   avatar: FileList
}

const avatarSchema = Yup.object().shape({
   avatar: Yup.mixed<FileList>().required('A file is required'),
   // .test(
   //    'fileSize',
   //    'File too large, please choose a file less than 5MB.',
   //    (value) => value && value[0] && value[0].size <= FILE_SIZE
   // )
   // .test(
   //    'fileFormat',
   //    'Unsupported Format, please choose a valid image format (jpg, jpeg, png, gif).',
   //    (value) =>
   //       value && value[0] && SUPPORTED_FORMATS.includes(value[0].type)
   // ),
})

const ProfileAvatarForm: React.FC = () => {
   const [preview, setPreview] = useState<string | null>(null)
   const {
      register,
      handleSubmit,
      watch,
      formState: { errors },
   } = useForm<IFormInput>({
      resolver: yupResolver(avatarSchema),
      mode: 'onChange',
   })

   const selectedFile = watch('avatar')
   const onSubmit = async (data: IFormInput) => {
      try {
         if (data.avatar && data.avatar.length) {
            const response = await uploadAvatar(data.avatar[0])
         }
      } catch (e) {
         console.error('Error uploading avatar:', e)
      }
   }

   const handleImageChange = () => {
      if (selectedFile && selectedFile.length > 0) {
         const reader = new FileReader()
         reader.onloadend = () => {
            setPreview(reader.result as string)
         }
         reader.readAsDataURL(selectedFile[0])
      } else {
         setPreview(null)
      }
   }

   useEffect(() => {
      handleImageChange()
   }, [selectedFile])

   return (
      <ProfileAvatarWrapper>
         <form onSubmit={handleSubmit(onSubmit)}>
            <ProfileAvatarContainer>
               {preview ? (
                  <img
                     src={preview}
                     alt="Avatar Preview"
                     style={{ width: '100px', marginBottom: '10px' }}
                  />
               ) : (
                  <>
                     <input
                        {...register('avatar')}
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        id="avatarInput"
                     />

                     <label htmlFor="avatarInput">
                        <UploadPhotoIco />
                     </label>
                  </>
               )}

               {errors.avatar && <p>{errors.avatar.message}</p>}
            </ProfileAvatarContainer>
            {/*<UploadAvatarBtn type="submit">Submit Avatar</UploadAvatarBtn>*/}
         </form>
      </ProfileAvatarWrapper>
   )
}

export default ProfileAvatarForm
