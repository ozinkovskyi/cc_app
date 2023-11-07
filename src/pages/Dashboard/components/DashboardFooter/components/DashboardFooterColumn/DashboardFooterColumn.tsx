import { DashboardFooterColumnContainer, DashboardFooterLink } from './styles'
import { Typography } from '@mui/material'
import React from 'react'

interface Props {
   title: string
   list: any[]
}
const DashboardFooterColumn: React.FC<Props> = ({ title, list }) => {
   return (
      <DashboardFooterColumnContainer>
         <Typography variant={'h3'}>{title}</Typography>
         {list.map(({ label, onClick }) => (
            <DashboardFooterLink disableRipple onClick={onClick}>
               <Typography variant={'body2'}>{label}</Typography>
            </DashboardFooterLink>
         ))}
      </DashboardFooterColumnContainer>
   )
}

export default DashboardFooterColumn
