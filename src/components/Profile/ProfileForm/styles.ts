import { ReactComponent as UploadPhoto } from '@material-design-icons/svg/outlined/add_a_photo.svg'
import { Box, Button } from '@mui/material'
import { device } from '../../../theme'
import { styled } from '@mui/system'

export const ProfileFormContainer = styled(Box)`
   display: flex;
   flex-direction: column;
   align-items: center;
   overflow: hidden;
   box-sizing: border-box;
`

export const ProfileFormDescriptionContainer = styled(Box)`
   font-size: 12px;
   width: 80%;
   display: flex;
   align-self: flex-start;
   p {
      font-size: 12px;
   }
`

export const ProfileAvatarContainer = styled(Box)`
   display: flex;
   width: 160px;
   height: 160px;
   flex-shrink: 0;
   background-color: ${({ theme }) => theme.palette.gray.primary};
   border-radius: 50%;
   overflow: hidden;
   margin: 8px 0 32px 0;
   cursor: pointer;
   align-items: center;
   justify-content: center;
`

export const UploadPhotoIco = styled(UploadPhoto)`
   fill: ${({ theme }) => theme.palette.white.primary};
   width: 62px;
   height: 62px;
`

export const ProfileBtnWrapper = styled(Box)`
   display: flex;
   width: 100%;
   justify-content: flex-end;
`

export const ProfileBtn = styled(Button)`
   width: 150px;
   height: 44px;
   border-radius: 16px;
   background-color: ${({ theme }) => theme.palette.purple.primary};
   color: ${({ theme }) => theme.palette.white.primary};

   &:disabled {
      background-color: ${({ theme }) => theme.palette.grey[400]};
      color: ${({ theme }) => theme.palette.grey[500]};
      cursor: not-allowed;
   }

   @media ${device.xs.max} {
      width: 100%;
   }
`
