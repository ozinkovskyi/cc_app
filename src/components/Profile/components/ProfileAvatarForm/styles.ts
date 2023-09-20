import { ReactComponent as UploadPhoto } from '@material-design-icons/svg/outlined/add_a_photo.svg'
import { Box, Button } from '@mui/material'
import { styled } from '@mui/system'

export const ProfileAvatarWrapper = styled(Box)`
   display: flex;
   align-self: center;
   justify-content: center;
   width: inherit;
   flex-shrink: 0;
`

export const ProfileAvatarContainer = styled(Box)`
   display: flex;
   width: 160px;
   height: 160px;
   background-color: ${({ theme }) => theme.palette.gray.primary};
   border-radius: 50%;
   overflow: hidden;
   margin: 8px 0 32px 0;
   cursor: pointer;
   align-items: center;
   justify-content: center;

   img {
      width: 160px;
      height: 160px;
      //object-fit: cover;
      display: block;
      object-fit: inherit;
   }
`

export const UploadAvatarBtn = styled(Button)``

export const UploadPhotoIco = styled(UploadPhoto)`
   fill: ${({ theme }) => theme.palette.white.primary};
   width: 62px;
   height: 62px;
   cursor: pointer;
`
