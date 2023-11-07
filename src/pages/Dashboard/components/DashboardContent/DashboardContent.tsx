import BentoBlockVariant2 from './components/BentoBlockVariant2'
import BentoBlockVariant1 from './components/BentoBlockVariant1'
import DashboardBlock from './components/DashboardBlock'
import { DashboardContentContainer } from './styles'
import SignUpBtn from './components/SignUpBtn'
import React from 'react'

const DashboardContent: React.FC = () => {
   return (
      <DashboardContentContainer id={'content'}>
         <DashboardBlock
            title={"We've all felt it"}
            subtitle={
               'In a world characterized by disconnection, where fans passionately crave authentic connections with their beloved idols, Be Closer adeptly tackles \n' +
               'the following key concerns'
            }
            child={<BentoBlockVariant1 />}
         />
         <DashboardBlock
            title={'Why choose Be Closer?'}
            subtitle={
               'Our platform opens the door to discovering your idols on a more personal level,\n' +
               ' allowing you to explore their world, understand yourself better, \n' +
               'and build meaningful relationships'
            }
            child={<BentoBlockVariant2 />}
         />
         <DashboardBlock
            title={
               'Inspiring conversations, \n' +
               'lifelong friendships.\n' +
               'Be greater, Be closer !'
            }
            child={<SignUpBtn />}
         />
      </DashboardContentContainer>
   )
}

export default DashboardContent
