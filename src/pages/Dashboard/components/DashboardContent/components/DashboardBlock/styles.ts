import { Box, Typography } from '@mui/material'
import { styled } from '@mui/system'

export const DashboardBlockContainer = styled(Box)`
   box-sizing: border-box;
   padding: 160px 0 0 0;
   display: flex;
   flex-direction: column;
   width: 100%;
`

export const DashboardBlockTitle = styled(Typography)`
   text-align: center;
   font-size: 68px;
   font-weight: 800;
   line-height: 120%; /* 81.6px */
   letter-spacing: -1.36px;
`

export const DashboardBlockSubTitle = styled(Typography)`
   text-align: center;
   font-size: 20px;
   font-style: normal;
   font-weight: 700;
   line-height: 150%;
`
