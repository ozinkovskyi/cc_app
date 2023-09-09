import ProfileBackArrow from './components/ProfileBackArrow'
import { ProfileHeaderContainer } from './styles'
import { Typography } from '@mui/material'
import React from 'react'

const ProfileHeader = () => {
   return (
      <ProfileHeaderContainer>
         <ProfileBackArrow />
         <Typography variant={'h3'}>Edit Profile</Typography>
      </ProfileHeaderContainer>
   )
}

export default ProfileHeader
