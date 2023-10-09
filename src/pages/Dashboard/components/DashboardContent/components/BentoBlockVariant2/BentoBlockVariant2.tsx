import {
   BentoBlockContainer,
   BentoBlockFirstRow,
   BentoBlockSecondRow,
   BentoBlockWrapper,
   BentoSubBlockContainer,
} from './styles'
import React from 'react'

const BentoBlockVariant2 = () => {
   return (
      <BentoBlockWrapper>
         <BentoBlockFirstRow>
            <BentoBlockContainer></BentoBlockContainer>
            <BentoBlockContainer></BentoBlockContainer>
         </BentoBlockFirstRow>
         <BentoBlockSecondRow>
            <BentoBlockContainer></BentoBlockContainer>
            <BentoSubBlockContainer>
               <BentoBlockContainer></BentoBlockContainer>
               <BentoBlockContainer></BentoBlockContainer>
            </BentoSubBlockContainer>
         </BentoBlockSecondRow>
      </BentoBlockWrapper>
   )
}

export default BentoBlockVariant2
