import {
   HomeBtn,
   UnavailableContainer,
   UnavailableContent,
   UnavailableContentSubtitle,
} from './style'
import DashboardHeader from '../Dashboard/components/DashboardHeader'
import { ROUTES } from '../../models/router/IRoute'
import { useNavigate } from 'react-router-dom'
import { Typography } from '@mui/material'
import React from 'react'

const Unavailable: React.FC = () => {
   const navigate = useNavigate()

   return (
      <UnavailableContainer>
         <DashboardHeader />
         <UnavailableContent>
            <Typography variant="h2">This page isn't available</Typography>
            <UnavailableContentSubtitle variant="h4">
               Sorry, you can't access this
            </UnavailableContentSubtitle>
            <HomeBtn onClick={() => navigate(ROUTES.HOME)}>Home</HomeBtn>
         </UnavailableContent>
      </UnavailableContainer>
   )
}

export default Unavailable
