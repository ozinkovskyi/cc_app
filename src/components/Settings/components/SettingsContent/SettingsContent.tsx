import {
   SettingsAvatarContainer,
   SettingsContentWrapper,
   SettingsNameContainer,
   UserAvatar,
   UserAvatarWrapper,
} from './styles'
import { selectProfile } from '../../../../store/slices/profileSlice'
import { useAppSelector } from '../../../../hooks'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'
import React from 'react'

const SettingsContent = () => {
   const { username, avatar } = useAppSelector(selectProfile, shallowEqual)
   //::TODO ::  implement avatar container
   return (
      <SettingsContentWrapper>
         {/*{avatar ? (*/}
         {/*   <SettingsAvatarContainer>*/}
         {/*      <img src={avatar} alt="user-avatar" />*/}
         {/*   </SettingsAvatarContainer>*/}
         {/*) : (*/}
         {/*   <UserAvatarWrapper>*/}
         {/*      <UserAvatar />*/}
         {/*   </UserAvatarWrapper>*/}
         {/*)}*/}
         <UserAvatarWrapper>
            <UserAvatar />
         </UserAvatarWrapper>
         <SettingsNameContainer>
            <Typography variant="h2">{username}</Typography>
         </SettingsNameContainer>
      </SettingsContentWrapper>
   )
}

export default SettingsContent
