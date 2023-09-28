import { ArrowBtn, BackArrow, SidebarHeaderContainer } from './styles'
import { Typography } from '@mui/material'
import React from 'react'

interface Props {
   title: string
   onClick: () => void
}

const SidebarHeader: React.FC<Props> = ({ onClick, title }) => {
   return (
      <SidebarHeaderContainer>
         <ArrowBtn onClick={onClick}>
            <BackArrow />
         </ArrowBtn>
         <Typography variant={'h3'}>{title}</Typography>
      </SidebarHeaderContainer>
   )
}

export default SidebarHeader
