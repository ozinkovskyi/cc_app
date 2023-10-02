import { ChangePassFormContainer } from './styles'
import Step1 from './components/Step1'
import Step2 from './components/Step2'
import React from 'react'

interface Props {
   currStep: number
   setCurrStep: React.Dispatch<React.SetStateAction<number>>
}

const ChangePassForm: React.FC<Props> = ({ currStep, setCurrStep }) => {
   const getRenderStep = (step: number) => {
      const steps: Record<number, React.ReactElement> = {
         1: <Step1 callback={setCurrStep} />,
         2: <Step2 />,
      }

      return steps[step] || <></>
   }

   return (
      <ChangePassFormContainer>
         {getRenderStep(currStep)}
      </ChangePassFormContainer>
   )
}

export default ChangePassForm
