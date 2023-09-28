import { Box, FormControlLabel } from '@mui/material'
import { styled } from '@mui/system'

export const LanguageFormWrapper = styled(Box)`
   width: 100%;
   border-radius: 16px;
   box-sizing: border-box;
   margin: 0;

   &:hover {
      background-color: ${({ theme }) => theme.palette.gray.primary};
   }

   & .MuiFormControlLabel-root {
      border-radius: 16px;
      padding: 8px 16px 8px 4px;
      box-sizing: border-box;
      margin: 0;
      width: 100%;
   }
`

export const LanguageFormControlLabel = styled(FormControlLabel)``
