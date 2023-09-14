import { ReactComponent as AddBtn } from '@material-design-icons/svg/filled/add.svg'
import { Box, Button, IconButton } from '@mui/material'
import { device } from '../../../../../theme'
import { styled } from '@mui/system'

export const ConversationInputWrapper = styled(Box)`
   margin: 12px 0 0 0;
   width: 100%;
   display: flex;
   flex-direction: column;
   align-items: center;
   gap: 8px;
   box-sizing: border-box;
   z-index: 100;
   @media ${device.xs.max} {
      flex-direction: column;
   }
`

export const ConversationCreateBtnWrapper = styled(Box)`
   display: flex;
   width: 100%;
   justify-content: flex-end;
`

export const ConversationCreateBtn = styled(Button)`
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
export const DescriptionBtnWrapper = styled(Box)`
   width: inherit;
   display: flex;
   justify-content: flex-start;
`
export const DescriptionBtn = styled(IconButton)``
export const AddIco = styled(AddBtn)`
   fill: ${({ theme }) => theme.palette.white.secondary};
`

export const DescriptionHintContainer = styled(Box)`
   display: flex;
   width: 70%;
   align-self: flex-start;
   margin: -8px 0 0 0;
`
