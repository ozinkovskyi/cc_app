import { device } from '../../../../theme'
import { Input } from '@mui/material'
import { styled } from '@mui/system'

export const CustomInput = styled(Input)`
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
