import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const DashboardContainer = styled(Box)`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   padding: 20px 0 0 0;
   box-sizing: border-box;
   display: flex;
   flex-direction: column;
   align-items: center;
   height: 100%;
   width: 100%;
   background: ${({ theme }) => theme.palette.main.background};
   box-shadow: 0 20px 40px 0 rgba(49, 34, 46, 0.2);
`
