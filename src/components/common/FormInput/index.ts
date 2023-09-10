import { TextField } from '@mui/material'
import { styled } from '@mui/system'

export const FormInput = styled(TextField)`
   margin: 12px 0;
   width: 100%;
   height: 55px;
   border-radius: 16px;
   border: 1px solid #343434;
   background: #262626;
   touch-action: manipulation;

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

   & .MuiInputBase-input:-webkit-autofill,
   & .MuiInputBase-input:-webkit-autofill:hover,
   & .MuiInputBase-input:-webkit-autofill:focus,
   & .MuiInputBase-input:-webkit-autofill:active {
      -webkit-box-shadow: 0 0 0 100px #262626 inset !important;
      -webkit-text-fill-color: ${({ theme }) => theme.palette.white.primary};
      border: 0 !important;
      outline: 0 !important;
      border-radius: 16px !important;
   }

   & .MuiInputBase-input:-webkit-autofill::first-line {
      font-family: inherit;
      font-size: inherit;
   }
`

export const SmallFormInput = styled(FormInput)`
   height: 44px;

   input {
      height: 44px;
      padding: 0 16px;
   }
   & .MuiInputLabel-root {
      top: -5px;
   }
   &:focus-within .MuiFormLabel-filled .MuiInputLabel-root {
      line-height: 2em;
   }
`
