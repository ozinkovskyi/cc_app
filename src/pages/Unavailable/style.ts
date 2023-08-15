import { SignUpBtn } from '../Dashboard/components/DashboardHeader/styles'
import { Box, Typography } from '@mui/material'
import { styled } from '@mui/system'

export const UnavailableContainer = styled(Box)`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   margin: 0 122px;
   padding: 24px 0 40px 0;
   box-sizing: border-box;
   display: flex;
   flex-direction: column;
   align-items: center;
   height: 100vh;
   width: 100%;
`

export const UnavailableContent = styled(Box)`
   display: flex;
   flex-direction: column;
   justify-content: center;
   align-items: center;
   height: 100%;
`

export const UnavailableContentSubtitle = styled(Typography)`
   color: ${({ theme }) => theme.palette.white.secondary};
   margin: 24px 0 32px 0;
`

export const HomeBtn = styled(SignUpBtn)`
   width: 100px;
`
