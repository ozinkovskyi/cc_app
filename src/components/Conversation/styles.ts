import { ReactComponent as Send } from '@material-design-icons/svg/filled/send.svg'
import { Box, Input } from '@mui/material'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import bg from '../../assets/img/bg.png'
import { styled } from '@mui/system'
import { device } from '../../theme'

export const ConversationWrapper = styled(Box)<{ hidden: boolean }>`
   background-color: ${({ theme }) => theme.palette.black.primary};
   width: 100%;
   justify-content: center;
   box-sizing: border-box;
   position: relative;
   overflow: hidden;
   display: ${({ hidden }) => (hidden ? 'none' : '')};
`

export const ConversationInput = styled(Input)`
   background-color: ${({ theme }) => theme.palette.gray.secondary};
   width: calc(100% - 200px);
   height: 60px;
   border-radius: 16px;
   padding: 16px 22px;
   position: absolute;
   top: calc(100% - 80px);
   @media ${device.md.max} {
      width: calc(100% - 48px);
   }
`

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

export const ConversationContainer = styled(Box)`
   display: flex;
   flex-direction: column;
   width: 100%;
   padding: 24px 100px 0 100px;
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
