import { ChangePassFormContainer } from './styles'
import React, { useState } from 'react'
import Step1 from './components/Step1'
import Step2 from './components/Step2'

const ChangePassForm = () => {
   const [currStep, setCurrStep] = useState<number>(1)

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
