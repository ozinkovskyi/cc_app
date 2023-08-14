import { TextField } from '@mui/material'
import { styled } from '@mui/system'

export const FormInput = styled(TextField)`
   margin: 8px 0;
   width: 100%;
   height: 55px;
   border-radius: 16px;
   border: 1px solid var(--gray, #343434);
   background: #262626;

   & .MuiInputLabel-root {
      color: ${({ theme }) => theme.palette.white.secondary};
   }
   & .MuiOutlinedInput-notchedOutline {
      border: none;
   }

   & .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline {
      border-top-color: transparent !important;
   }

   & .MuiInputLabel-root.Mui-focused {
      color: ${({ theme }) => theme.palette.white.primary};
   }
`
