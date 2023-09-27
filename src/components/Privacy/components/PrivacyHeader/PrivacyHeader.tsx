import PrivacyBackArrow from './components/PrivacyBackArrow'
import { PrivacyHeaderContainer } from './styles'
import { useTranslation } from 'react-i18next'
import { Typography } from '@mui/material'
import React from 'react'

const PrivacyHeader = () => {
   const { t } = useTranslation()

   return (
      <PrivacyHeaderContainer>
         <PrivacyBackArrow />
         <Typography variant={'h3'}>
            {t('settings.privacy_and_security')}
         </Typography>
      </PrivacyHeaderContainer>
   )
}

export default PrivacyHeader
