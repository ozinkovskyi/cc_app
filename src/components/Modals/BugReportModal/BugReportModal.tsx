import BugReportModalForm from './components/BugReportModalForm'
import { IGlobalState } from '../../../models/storeModels'
import { BugReportModalContainer } from './styles'
import { useAppSelector } from '../../../hooks'
import { ModalLine } from '../common/styles'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'
import React from 'react'

const BugReportModal = () => {
   const title = useAppSelector(
      (state: IGlobalState) => state.modal.modalBody.title,
      shallowEqual
   )
   return (
      <BugReportModalContainer>
         <Typography variant="h2">{title}</Typography>
         <ModalLine />
         <BugReportModalForm />
      </BugReportModalContainer>
   )
}

export default BugReportModal
