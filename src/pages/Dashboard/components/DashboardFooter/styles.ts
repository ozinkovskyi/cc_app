import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const DashboardFooterContainer = styled(Box)`
   display: flex;
   height: 370px;
   background: ${({ theme }) => theme.palette.black.primary};
   width: 100%;
`
