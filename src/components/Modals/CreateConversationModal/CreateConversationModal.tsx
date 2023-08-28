import { IGlobalState } from '../../../models/storeModels'
import { ConversationModalContainer } from './styles'
import { useAppSelector } from '../../../hooks'
import { ModalLine } from '../common/styles'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'
import React, { useState } from 'react'
import Step2 from './components/Step2'
import Step1 from './components/Step1'

const CreateConversationModal = () => {
   const [currStep, setCurrStep] = useState<number>(1)
   const [error, setError] = useState<string | null>(null)
   const title = useAppSelector(
      (state: IGlobalState) => state.modal.modalBody.title,
      shallowEqual
   )

   const getRenderStep = (step: number) => {
      const steps: Record<number, React.ReactElement> = {
         1: <Step1 callback={setCurrStep} setError={setError} />,
         2: <Step2 callback={setCurrStep} error={error} setError={setError} />,
      }
      return steps[step] || <></>
   }

   return (
      <ConversationModalContainer>
         <Typography variant="h2">{title}</Typography>
         <ModalLine />
         {getRenderStep(currStep)}
      </ConversationModalContainer>
   )
}

export default CreateConversationModal
