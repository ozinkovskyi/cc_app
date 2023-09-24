import { Box, Typography } from '@mui/material'
import { styled } from '@mui/system'

export const LanguageLabelContainer = styled(Box)`
   display: flex;
   width: inherit;
   flex-direction: column;
   margin: 0 0 0 12px;
   user-select: none;
`

export const LanguageLabelSubtitle = styled(Typography)<{ rtl: boolean }>`
   font-size: 12px;
   align-self: ${({ rtl }) => (rtl ? 'flex-end' : 'flex-start')};
`
