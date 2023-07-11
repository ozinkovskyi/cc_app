import { ReactComponent as Close } from '@material-design-icons/svg/filled/close.svg'
import { Box, Input, Typography } from '@mui/material'
import { styled } from '@mui/system'
import { device } from '../../theme'

export const SearchBarContainer = styled(Box)<{ hidden: boolean }>`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   padding: 8px;
   flex-direction: column;
   width: 430px;
   box-sizing: border-box;
   position: relative;
   display: ${({ hidden }) => (hidden ? 'none' : 'flex')};
   border-left: 1px solid ${({ theme }) => theme.palette.gray.secondary};
   @media ${device.xs.max} {
      width: 100%;
   }
`

export const SearchBarHeaderContainer = styled(Box)`
   padding: 0 6px 8px 6px;
   display: flex;
`

export const SearchInput = styled(Input)`
   background-color: ${({ theme }) => theme.palette.gray.primary};
   display: flex;
   width: 100%;
   padding: 11px 16px;
   margin: 0 0 0 8px;
   flex-direction: row;
   align-items: center;
   gap: 10px;
   border-radius: 16px;
   height: 40px;
`

export const SearchBarContentContainer = styled(Box)`
   display: flex;
   flex-direction: column;
   width: 100%;
   height: 100%;
   overflow: auto;
   box-sizing: border-box;
`

export const CountContainer = styled(Typography)`
   padding: 18px;
`

export const CloseIco = styled(Close)`
   fill: ${({ theme }) => theme.palette.white.secondary};
`
