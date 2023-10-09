import {
   BentoBlockContainer,
   BentoBlockFirstRow,
   BentoBlockSecondRow,
   BentoBlockWrapper,
} from './styles'
import React from 'react'

const BentoBlockVariant1 = () => {
   return (
      <BentoBlockWrapper>
         <BentoBlockFirstRow>
            <BentoBlockContainer></BentoBlockContainer>
            <BentoBlockContainer></BentoBlockContainer>
         </BentoBlockFirstRow>
         <BentoBlockSecondRow>
            <BentoBlockContainer></BentoBlockContainer>
            <BentoBlockContainer></BentoBlockContainer>
         </BentoBlockSecondRow>
      </BentoBlockWrapper>
   )
}

export default BentoBlockVariant1
