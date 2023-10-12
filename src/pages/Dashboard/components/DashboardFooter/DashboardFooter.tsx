import DashboardFooterColumn from './components/DashboardFooterColumn'
import { DashboardFooterContainer } from './styles'
import React from 'react'

const DashboardFooter = () => {
   const schema = [
      { title: 'Be > Closer', list: ['About us', 'Features'] },
      { title: 'Updates', list: ['Instagram', 'TikTok'] },
      { title: 'Downloads', list: ['IOS', 'Android'] },
      {
         title: 'Legal',
         list: ['Terms & Conditions', 'Privacy Policy'],
      },
   ]

   return (
      <DashboardFooterContainer>
         {schema.map(({ title, list }) => (
            <DashboardFooterColumn title={title} list={list} />
         ))}
      </DashboardFooterContainer>
   )
}

export default DashboardFooter
