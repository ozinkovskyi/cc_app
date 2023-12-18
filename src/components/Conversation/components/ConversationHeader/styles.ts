import { Box, IconButton } from '@mui/material'
import { styled } from '@mui/system'

import { ReactComponent as Arrow } from '@material-design-icons/svg/filled/arrow_back.svg'
import { device } from '../../../../theme'

export const ConversationHeaderContainer = styled(Box)`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   width: 100%;
   display: flex;
   padding: 8px 12px 8px 24px;
   align-items: center;
   height: 56px;
   box-sizing: border-box;
   justify-content: space-between;
   cursor: default;
   @media ${device.sm.max} {
      padding: 8px;
   }
`
export const BackArrow = styled(Arrow)`
   width: 24px;
   height: 24px;
   fill: ${({ theme }) => theme.palette.white.secondary};
`

export const ArrowWrapper = styled(IconButton)`
   display: none;
   @media ${device.sm.max} {
      display: flex;
   }
`
