import { ReactComponent as Send } from '@material-design-icons/svg/filled/send.svg'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import bg from '../../../../assets/img/bg.png'
import { device } from '../../../../theme'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const SendBtn = styled(Send)<{ hidden: boolean }>`
   fill: ${({ theme }) => theme.palette.white.primary};
   cursor: pointer;
   position: absolute;
   top: calc(100% - 63px);
   right: 120px;
   z-index: 2;
   display: ${({ hidden }) => (hidden ? 'none' : 'block')};

   &:hover {
      fill: ${({ theme }) => theme.palette.white.primary};
   }
`

export const ConversationContainer = styled(Box)<{ isSearchBar: boolean }>`
   display: flex;
   flex-direction: column;
   width: 100%;
   padding: ${({ isSearchBar }) =>
      isSearchBar ? '24px 24px 0 24px' : '24px 100px 0 100px'};
   height: 100%;
   overflow: auto;
   box-sizing: border-box;
   margin: 0 0 145px 0;
   @media ${device.md.max} {
      padding: 24px 24px 0 24px;
   }
`
export const BgWrapper = styled(Box)`
   display: flex;
   flex-direction: column;
   align-items: center;
   width: inherit;
   background-image: url(${bg});
   height: 100%;
`
