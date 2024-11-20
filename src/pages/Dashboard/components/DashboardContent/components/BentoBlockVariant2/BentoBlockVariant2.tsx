import {
   BentoBlockContainer,
   BentoBlockFirstRow,
   BentoBlockSecondRow,
   BentoBlockWrapper,
   BentoImgContainer,
   BentoMsgContainer,
   BentoSubBlockContainer,
   BentoTag,
   BentoTagContainer,
   SpecialBentoBlockContainer,
} from './styles'
import { Typography } from '@mui/material'
import BentoMsg from '../common/BentoMsg'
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

   const messages1 = [
      {
         content:
            'I have dedicated my life to creating new\n' +
            'technologies, exploring the power of electricity, and\n' +
            'solving the mysteries of the universe.',
         date: '9:42',
      },
      {
         content: 'Why did you decide to become an inventor?',
         date: '10:34',
      },
      {
         content:
            'From a young age, I was fascinated by technology, mechanisms, and electricity.',
         date: '10:34',
      },
   ]

   const messages2 = [
      {
         content:
            '"Education is the most powerful weapon which you can use to change the world"',
         date: 'Nelson Mandela',
      },
      {
         content:
            '"One of the greatest discoveries a man makes, one of his great surprises, is to find he can do what he was afraid he couldn\'t do."',
         date: 'Henry Ford',
      },
      {
         content:
            '"All grown-ups were once children, but only a few of them remember it"',
         date: 'Antoine de Saint-Exupéry',
      },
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
                  <BentoMsgContainer>
                     {messages1.map((message, index) => (
                        <BentoMsg
                           key={index}
                           style={
                              index % 2 === 0 ? { marginRight: '40px' } : {}
                           }
                           content={message.content}
                           date={message.date}
                        />
                     ))}
                  </BentoMsgContainer>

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
                  <BentoMsgContainer>
                     {messages2.map((message, index) => (
                        <BentoMsg
                           key={index}
                           style={{
                              marginRight: `${Math.max(68 - index * 26, 0)}px`,
                              opacity: index % 2 === 0 ? '0.5' : '1',
                              marginLeft: index % 2 === 0 ? '0' : '20px',
                           }}
                           content={message.content}
                           date={message.date}
                        />
                     ))}
                  </BentoMsgContainer>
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
