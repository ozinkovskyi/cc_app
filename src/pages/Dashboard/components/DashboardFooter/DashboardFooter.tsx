import DashboardFooterColumn from './components/DashboardFooterColumn'
import { ROUTES } from '../../../../models/router/IRoute'
import { DashboardFooterContainer } from './styles'
import { useNavigate } from 'react-router-dom'
import React from 'react'

const DashboardFooter = () => {
   const navigate = useNavigate()

   const schema = [
      {
         title: 'Be > Closer',
         list: [
            { label: 'About us', onClick: () => navigate(ROUTES.HOME) },
            { label: 'Features', onClick: () => navigate(ROUTES.HOME) },
         ],
      },
      {
         title: 'Updates',
         list: [
            { label: 'Instagram', onClick: () => null },
            { label: 'TikTok', onClick: () => null },
         ],
      },
      {
         title: 'Downloads',
         list: [
            { label: 'IOS', onClick: () => null },
            { label: 'Android', onClick: () => null },
         ],
      },
      {
         title: 'Legal',
         list: [
            {
               label: 'Terms & Conditions',
               onClick: () => navigate(ROUTES.TERMS),
            },
            {
               label: 'Privacy Policy',
               onClick: () => navigate(ROUTES.PRIVACY),
            },
         ],
      },
   ]

   return (
      <DashboardFooterContainer>
         {schema.map(({ title, list }, i) => (
            <React.Fragment key={title}>
               <DashboardFooterColumn title={title} list={list} />
            </React.Fragment>
         ))}
      </DashboardFooterContainer>
   )
}

export default DashboardFooter
