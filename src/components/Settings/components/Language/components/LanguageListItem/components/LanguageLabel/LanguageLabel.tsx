import { LanguageLabelContainer, LanguageLabelSubtitle } from './styles'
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
         <LanguageLabelSubtitle variant={'body2'} rtl={rtl}>
            {subtitle}
         </LanguageLabelSubtitle>
      </LanguageLabelContainer>
   )
}

export default LanguageLabel
