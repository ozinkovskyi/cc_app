import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const DashboardContainer = styled(Box)`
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
