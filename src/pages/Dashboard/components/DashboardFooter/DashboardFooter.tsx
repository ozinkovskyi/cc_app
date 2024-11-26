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
            { label: 'Contact us', onClick: () => navigate(ROUTES.CONTACT_US) },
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
            {
               label: 'IOS',
               onClick: () =>
                  window.open(
                     'https://apps.apple.com/us/app/be-closer/id6557075843?l=en-GB',
                     '_blank'
                  ),
            },
         ],
      },
      {
         title: 'Copyright © 2024 by Be Closer \n' + 'All rights reserved.',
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
