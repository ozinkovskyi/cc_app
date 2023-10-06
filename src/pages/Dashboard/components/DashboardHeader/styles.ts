import { SignUpBtn as Btn } from '../DashboardContent/components/Hero/styles'
import { Box, Typography } from '@mui/material'
import { styled } from '@mui/system'

export const DashboardHeaderContainer = styled(Box)`
   padding: 0 122px;
   width: inherit;
   display: flex;
   justify-content: space-between;
   box-sizing: border-box;
   align-items: center;
`

export const DashboardHeaderBtnGroup = styled(Box)`
   display: flex;
   align-items: center;
   box-sizing: border-box;
   gap: 24px;
`

export const LoginBtn = styled(Typography)`
   cursor: pointer;
   font-weight: 600;
`

export const SignUpBtn = styled(Btn)`
   border-radius: 24px;
   width: 194px;
   height: 45px;
`
