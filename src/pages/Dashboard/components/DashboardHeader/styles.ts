import { Box, Button, Typography } from '@mui/material'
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

export const SignUpBtn = styled(Button)`
   text-transform: none;
   border-radius: 24px;
   width: 194px;
   height: 45px;
   color: ${({ theme }) => theme.palette.white.primary};
   background-color: ${({ theme }) => theme.palette.purple.primary};
   padding: 0;

   p {
      font-weight: 600;
   }

   &:hover {
      border: 1px solid ${({ theme }) => theme.palette.gray.secondary};
      background-color: transparent;
      color: ${({ theme }) => theme.palette.white.primary};
   }

   &:disabled {
      color: ${({ theme }) => theme.palette.grey[500]};
      background-color: ${({ theme }) => theme.palette.grey[200]};
      cursor: not-allowed;
   }
`
