import LanguageBackArrow from './components/LanguageBackArrow'
import { LanguageHeaderContainer } from './styles'
import { useTranslation } from 'react-i18next'
import { Typography } from '@mui/material'
import React from 'react'

const LanguageHeader = () => {
   const { t } = useTranslation()

   return (
      <LanguageHeaderContainer>
         <LanguageBackArrow />
         <Typography variant={'h3'}>{t('settings.language')}</Typography>
      </LanguageHeaderContainer>
   )
}

export default LanguageHeader
