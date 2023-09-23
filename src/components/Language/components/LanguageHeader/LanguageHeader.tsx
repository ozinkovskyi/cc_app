import LanguageBackArrow from './components/LanguageBackArrow'
import { LanguageHeaderContainer } from './styles'
import { Typography } from '@mui/material'
import React from 'react'

const LanguageHeader = () => {
   return (
      <LanguageHeaderContainer>
         <LanguageBackArrow />
         <Typography variant={'h3'}>Language</Typography>
      </LanguageHeaderContainer>
   )
}

export default LanguageHeader
