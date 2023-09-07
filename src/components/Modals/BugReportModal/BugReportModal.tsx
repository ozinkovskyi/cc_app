import SuccessReportModal from './components/SuccessReportModal/SuccessReportModal'
import BugReportModalForm from './components/BugReportModalForm'
import { IGlobalState } from '../../../models/storeModels'
import { BugReportModalContainer } from './styles'
import { useAppSelector } from '../../../hooks'
import { ModalLine } from '../common/styles'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'
import React, { useState } from 'react'

const BugReportModal = () => {
   const [currStep, setCurrStep] = useState<number>(1)
   const title = useAppSelector(
      (state: IGlobalState) => state.modal.modalBody.title,
      shallowEqual
   )

   const getRenderStep = (step: number) => {
      const steps: Record<number, React.ReactElement> = {
         1: <BugReportModalForm callback={setCurrStep} />,
         2: <SuccessReportModal />,
      }
      return steps[step] || <></>
   }
   return (
      <BugReportModalContainer>
         <Typography variant="h2">{title}</Typography>
         <ModalLine />
         {getRenderStep(currStep)}
      </BugReportModalContainer>
   )
}

export default BugReportModal
