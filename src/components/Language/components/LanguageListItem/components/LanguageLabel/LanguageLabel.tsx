import { LanguageLabelContainer } from './styles'
import { Typography } from '@mui/material'
import React from 'react'

interface LanguageLabelProps {
   title: string
   subtitle: string
   rtl: boolean
}
const LanguageLabel: React.FC<LanguageLabelProps> = ({
   title,
   subtitle,
   rtl,
}) => {
   return (
      <LanguageLabelContainer>
         <Typography variant={'body1'}>{title}</Typography>
         <Typography variant={'body2'} sx={{ fontSize: '12px' }}>
            {subtitle}
         </Typography>
      </LanguageLabelContainer>
   )
}

export default LanguageLabel
