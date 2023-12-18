import { Avatar, Box } from '@mui/material'
import { styled } from '@mui/system'

export const SettingsContentWrapper = styled(Box)`
   display: flex;
   flex-direction: column;
   width: 100%;
   box-sizing: border-box;
   margin: 0 0 8px 0;
`

export const SettingsAvatarContainer = styled(Box)`
   background: grey;
   flex-direction: column;
   border-radius: 16px;
   width: inherit;
   box-sizing: border-box;
`

export const UserAvatarWrapper = styled(Box)`
   display: flex;
   align-items: center;
   justify-content: center;
`
export const UserAvatar = styled(Avatar)`
   object-fit: cover;
   width: 240px;
   height: 240px;
   background-color: ${({ theme }) => theme.palette.white.secondary};
   svg {
      fill: ${({ theme }) => theme.palette.black.secondary};
   }
`

export const SettingsNameContainer = styled(Box)`
   box-sizing: border-box;
   display: flex;
   padding: 12px 16px;
`
