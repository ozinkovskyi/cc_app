import { ReactComponent as Done } from '@material-design-icons/svg/outlined/done.svg'
import { Box, IconButton } from '@mui/material'
import { styled } from '@mui/system'

export const SubmitBtnWrapper = styled(Box)`
   margin: 24px 0 0 0;
   display: flex;
   width: 100%;
   align-items: center;
   justify-content: flex-end;
`
export const SubmitBtn = styled(IconButton)`
   background: ${({ theme }) => theme.palette.purple.primary};
   width: 56px;
   height: 56px;
   display: flex;
   justify-content: center;
   align-items: center;
   border-radius: 50%;
   box-sizing: border-box;
   cursor: pointer;

   &:hover {
      background-color: ${({ theme }) => theme.palette.gray.secondary};
   }

   &:disabled {
      background-color: ${({ theme }) => theme.palette.gray.secondary};
   }
`

export const DoneIco = styled(Done)`
   fill: ${({ theme }) => theme.palette.white.primary};
   margin: 0 2px 0 0;
`
