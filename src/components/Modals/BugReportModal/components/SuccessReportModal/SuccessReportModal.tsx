import { SuccessReportModalContainer } from './styles'
import { Typography } from '@mui/material'
import React from 'react'

const SuccessReportModal = () => {
   return (
      <SuccessReportModalContainer>
         <Typography variant={'body1'}>
            Your report has been successfully submitted.
         </Typography>
      </SuccessReportModalContainer>
   )
}

export default SuccessReportModal
