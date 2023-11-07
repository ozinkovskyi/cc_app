import {
   BentoBlockContainer,
   BentoBlockFirstRow,
   BentoBlockSecondRow,
   BentoBlockWrapper,
} from './styles'
import { Typography } from '@mui/material'
import React from 'react'

const BentoBlockVariant1 = () => {
   return (
      <BentoBlockWrapper>
         <BentoBlockFirstRow>
            <BentoBlockContainer>
               <Typography variant={'h1'}>Distant Bonds</Typography>
               <Typography variant={'h3'}>
                  Traditional fan interactions often lack depth and
                  personalization, leaving us yearning for closer, more
                  meaningful connections with our idols
               </Typography>
            </BentoBlockContainer>
            <BentoBlockContainer>
               <Typography variant={'h1'}>Geographic Barriers</Typography>
               <Typography variant={'h3'}>
                  Geographic barriers frequently prevent us from engaging
                  face-to-face with our idols, limiting the possibility of
                  forming meaningful connections
               </Typography>
            </BentoBlockContainer>
         </BentoBlockFirstRow>
         <BentoBlockSecondRow>
            <BentoBlockContainer>
               <Typography variant={'h1'}>Unreachable Idols</Typography>
               <Typography variant={'h3'}>
                  Forging bonds with renowned figures can seem impossible,
                  especially posthumously, leading to a sense of disconnection
                  from our idols
               </Typography>
            </BentoBlockContainer>
            <BentoBlockContainer>
               <Typography variant={'h1'}>Battling Untruths</Typography>
               <Typography variant={'h3'}>
                  The world of fame is often marred by rumors and misinformation
                  , making it challenging to discern fact from fiction regarding
                  our beloved icons
               </Typography>
            </BentoBlockContainer>
         </BentoBlockSecondRow>
      </BentoBlockWrapper>
   )
}

export default BentoBlockVariant1
