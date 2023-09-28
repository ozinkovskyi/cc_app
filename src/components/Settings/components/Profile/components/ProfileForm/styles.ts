import { device } from '../../../../../../theme'
import { Box, Button } from '@mui/material'
import { styled } from '@mui/system'

export const ProfileFormContainer = styled(Box)`
   display: flex;
   flex-direction: column;
   align-items: center;
   overflow: hidden;
   box-sizing: border-box;
`

export const ProfileFormDescriptionContainer = styled(Box)`
   font-size: 12px;
   width: 80%;
   display: flex;
   align-self: flex-start;
   p {
      font-size: 12px;
   }
`

export const ProfileBtnWrapper = styled(Box)`
   display: flex;
   width: 100%;
   justify-content: flex-end;
`

export const ProfileBtn = styled(Button)`
   width: 150px;
   height: 44px;
   border-radius: 16px;
   background-color: ${({ theme }) => theme.palette.purple.primary};
   color: ${({ theme }) => theme.palette.white.primary};

   &:disabled {
      background-color: ${({ theme }) => theme.palette.grey[400]};
      color: ${({ theme }) => theme.palette.grey[500]};
      cursor: not-allowed;
   }

   @media ${device.xs.max} {
      width: 100%;
   }
`
