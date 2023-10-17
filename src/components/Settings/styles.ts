import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const SettingsWrapper = styled(Box)`
   width: inherit;
   overflow: auto;
   border-right: 1px solid ${({ theme }) => theme.palette.gray.secondary};
`
