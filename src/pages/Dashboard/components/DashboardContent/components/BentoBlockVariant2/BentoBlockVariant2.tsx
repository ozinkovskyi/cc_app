import {
   BentoBlockContainer,
   BentoBlockFirstRow,
   BentoBlockSecondRow,
   BentoBlockWrapper,
   BentoImgContainer,
   BentoSubBlockContainer,
   BentoTag,
   BentoTagContainer,
   SpecialBentoBlockContainer,
} from './styles'
import { Typography } from '@mui/material'
import React from 'react'

const BentoBlockVariant2 = () => {
   const heroLabels: string[][] = [
      [
         'Chefs',
         'Influencers',
         'Artists',
         'Actors',
         'Musicians',
         'YouTubers',
         'Bloggers',
         'Entrepreneurs',
         'Athletes',
         'Authors',
         'Fashion Icons',
         'Models',
         'Politicians',
         'Activists',
      ],
      [
         'Professional Gamers',
         'Scientists',
         'Tech Innovators',
         'Business Leaders',
         'Podcasters',
         'Dancers',
         'Photographers',
         'Film Directors',
         'Visual Artists',
         'Comedians',
         'Social Media Stars',
         'Journalists',
         'Radio Personalities',
         'Motivational Speakers',
      ],
      [
         'Illustrators',
         'Graphic Designers',
         'DJs',
         'Vloggers',
         'Stage Performers',
         'Screenwriters',
         'Cinematographers',
         'Fashion Designers',
         'Makeup Artists',
         'Public Speakers',
         'Environmentalists',
         'Historical Figures',
         'Fictional Characters',
         'Philanthropists',
         'Anyone from your idols',
      ],
   ]

   return (
      <BentoBlockWrapper>
         <BentoBlockFirstRow>
            <BentoBlockContainer>
               <BentoTagContainer>
                  {heroLabels.map((row, rowIndex) => (
                     <div
                        key={rowIndex}
                        style={{
                           display: 'flex',
                           gap: '8px',
                           marginBottom: '16px',
                           overflow: 'hidden',
                        }}
                     >
                        {row.map((label, labelIndex) => (
                           <BentoTag
                              key={labelIndex}
                              hasOpacity={rowIndex !== 1}
                           >
                              <Typography variant="body1">{label}</Typography>
                           </BentoTag>
                        ))}
                     </div>
                  ))}
               </BentoTagContainer>
               <Typography variant={'h1'}>Unique Connections</Typography>
               <Typography variant={'h3'}>
                  Choose your interests, and our app will connect you with
                  famous personalities simulated by advanced AI
               </Typography>
            </BentoBlockContainer>
            <BentoBlockContainer>
               <SpecialBentoBlockContainer>
                  Conversations that inspire, with anyone you desire
               </SpecialBentoBlockContainer>
            </BentoBlockContainer>
         </BentoBlockFirstRow>
         <BentoBlockSecondRow>
            <BentoBlockContainer>
               <BentoImgContainer>
                  <Typography variant={'h1'}>Self-Discovery</Typography>
                  <Typography variant={'h3'}>
                     Discover more about yourself, learn new insights, and
                     expand your knowledge through engaging
                  </Typography>
               </BentoImgContainer>
            </BentoBlockContainer>
            <BentoSubBlockContainer>
               <BentoBlockContainer>
                  <Typography variant={'h1'}>
                     Conversations that Interest
                  </Typography>
                  <Typography variant={'h3'}>
                     Dive into captivating discussions tailored to your
                     interests. Explore topics that truly intrigue, inspire, and
                     enrich your experience
                  </Typography>
               </BentoBlockContainer>
               <BentoBlockContainer>
                  <Typography variant={'h1'}>Important Quotes </Typography>
                  <Typography variant={'h3'}>
                     Save valuable messages in Favorites during your
                     AI-simulated conversations with famous personalities for
                     easy access later
                  </Typography>
               </BentoBlockContainer>
            </BentoSubBlockContainer>
         </BentoBlockSecondRow>
      </BentoBlockWrapper>
   )
}

export default BentoBlockVariant2
