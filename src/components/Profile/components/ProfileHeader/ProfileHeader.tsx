import ProfileBackArrow from './components/ProfileBackArrow'
import { ProfileHeaderContainer } from './styles'
import { useTranslation } from 'react-i18next'
import { Typography } from '@mui/material'
import React from 'react'

const ProfileHeader = () => {
   const { t } = useTranslation()
   return (
      <ProfileHeaderContainer>
         <ProfileBackArrow />
         <Typography variant={'h3'}>{t('profile.title')}</Typography>
      </ProfileHeaderContainer>
   )
}

export default ProfileHeader
