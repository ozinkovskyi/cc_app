import { device } from '../../../../theme'
import { Input } from '@mui/material'
import { styled } from '@mui/system'

export const CustomInput = styled(Input)<{ isSearchBar: boolean }>`
   font-family: Manrope, sans-serif;
   font-size: 16px !important;
   background-color: ${({ theme }) => theme.palette.gray.secondary};
   width: ${({ isSearchBar }) =>
      isSearchBar ? 'calc(100% - 48px)' : 'calc(100% - 200px)'};
   height: 60px;
   border-radius: 16px;
   padding: 16px 62px 16px 22px;
   position: absolute;
   touch-action: manipulation;
   top: calc(100% - 80px);
   @media ${device.md.max} {
      width: calc(100% - 48px);
   }
   @media ${device.sm.max} {
      width: calc(100% - 18px);
      height: 44px;
      top: calc(100% - 54px);
   }
`
