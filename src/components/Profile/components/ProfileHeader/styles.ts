import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const ProfileHeaderContainer = styled(Box)`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   padding: 0 6px 8px 6px;
   display: flex;
   align-items: center;
   cursor: default;
   gap: 14px;
`
