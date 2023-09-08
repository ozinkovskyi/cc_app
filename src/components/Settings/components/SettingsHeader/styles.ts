import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const SettingsHeaderContainer = styled(Box)`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   padding: 0 6px 8px 6px;
   display: flex;
   align-items: center;
   justify-content: space-between;
   cursor: default;
`

export const SettingsHeaderContentWrapper = styled(Box)`
   display: flex;
   align-items: center;
   gap: 14px;
`
