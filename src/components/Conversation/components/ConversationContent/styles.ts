import { ReactComponent as Send } from '@material-design-icons/svg/filled/send.svg'
import { Box, IconButton } from '@mui/material'
import bg from '../../../../assets/img/bg.png'
import { device } from '../../../../theme'
import { animated } from 'react-spring'
import { styled } from '@mui/system'

export const SendBtn = styled(IconButton)<{ hidden: boolean }>`
   width: 38px;
   height: 38px;
   box-sizing: border-box;
   cursor: pointer;
   position: absolute;
   top: calc(100% - 68px);
   right: 120px;
   z-index: 2;
   display: ${({ hidden }) => (hidden ? 'none' : 'block')};

   &:hover {
      fill: ${({ theme }) => theme.palette.white.primary};
   }

   @media ${device.md.max} {
      left: calc(100% - 80px);
   }
   @media ${device.sm.max} {
      top: calc(100% - 52px);
      left: calc(100% - 65px);
   }
`

export const SendBtnIco = styled(Send)`
   fill: ${({ theme }) => theme.palette.white.primary};
`

export const ConversationContainer = styled(animated(Box))<{
   isSearchBar: boolean
   isMobSearch: boolean
}>`
   display: flex;
   flex-direction: column;
   width: 100%;
   padding: ${({ isSearchBar }) =>
      isSearchBar ? '24px 18px 0 24px' : '24px 94px 0 100px'};
   height: 100%;
   overflow: auto;
   box-sizing: border-box;
   margin: 0 0 145px 0;
   transition: all 0.3s cubic-bezier(0.33, 0.63, 0.21, 0.74);
   @media ${device.md.max} {
      padding: 24px 18px 0 24px;
   }
   @media ${device.sm.max} {
      padding: 24px 8px 0 8px;
      margin: ${({ isMobSearch }) =>
         isMobSearch ? '0 0 104px 0;' : '0 0 122px 0;'};
   }

   ::-webkit-scrollbar {
      width: 6px;
   }

   ::-webkit-scrollbar-thumb {
      background-color: rgba(0, 0, 0, 0);
   }

   &:hover::-webkit-scrollbar-thumb {
      background-color: rgba(128, 128, 128, 0.3);
      border-radius: 6px;
   }

   ::-webkit-scrollbar-track {
      background-color: transparent;
   }
`
export const BgWrapper = styled(Box)`
   display: flex;
   flex-direction: column;
   align-items: center;
   width: inherit;
   box-sizing: border-box;
   background-image: url(${bg});
   height: 100%;
`
