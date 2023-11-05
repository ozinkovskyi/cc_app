import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const SettingsWrapper = styled(Box)<{ hidden: boolean }>`
   display: ${({ hidden }) => (hidden ? 'none' : 'flex')};
   width: inherit;
   overflow: auto;
   border-right: 1px solid ${({ theme }) => theme.palette.gray.secondary};
`
