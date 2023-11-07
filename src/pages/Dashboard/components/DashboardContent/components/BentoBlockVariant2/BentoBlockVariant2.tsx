import {
   BentoBlockContainer,
   BentoBlockFirstRow,
   BentoBlockSecondRow,
   BentoBlockWrapper,
   BentoSubBlockContainer,
} from './styles'
import { Typography } from '@mui/material'
import React from 'react'

const BentoBlockVariant2 = () => {
   return (
      <BentoBlockWrapper>
         <BentoBlockFirstRow>
            <BentoBlockContainer>
               <Typography variant={'h1'}>Versatile celebrities</Typography>
               <Typography variant={'h3'}>
                  From renowned actors to visionary tech innovators and many
                  more, our platform connects you with a diverse array of
                  influential personalities
               </Typography>
            </BentoBlockContainer>
            <BentoBlockContainer>
               <Typography variant={'h1'}>Authentic AI Chats</Typography>
               <Typography variant={'h3'}>
                  Our advanced AI technology mimics the unique personalities of
                  your favorite icons, creating a remarkably life like
                  experience
               </Typography>
            </BentoBlockContainer>
         </BentoBlockFirstRow>
         <BentoBlockSecondRow>
            <BentoBlockContainer>
               <Typography variant={'h1'}>Unique Connections</Typography>
               <Typography variant={'h3'}>
                  Forge genuine connections with AI-powered celebrities that
                  transcend conversation, making them your close companions
               </Typography>
            </BentoBlockContainer>
            <BentoSubBlockContainer>
               <BentoBlockContainer>
                  <Typography variant={'h1'}>Open Conversations</Typography>
                  <Typography variant={'h3'}>
                     Explore limitless topics, engage in meaningful discussions,
                     ask burning questions, and discover intriguing insights
                     about your idols
                  </Typography>
               </BentoBlockContainer>
               <BentoBlockContainer>
                  <Typography variant={'h1'}>Self-Discovery</Typography>
                  <Typography variant={'h3'}>
                     Discover more about yourself, learn new insights, and
                     expand your knowledge through engaging interactions with
                     your favorite icons
                  </Typography>
               </BentoBlockContainer>
            </BentoSubBlockContainer>
         </BentoBlockSecondRow>
      </BentoBlockWrapper>
   )
}

export default BentoBlockVariant2
