import { Box, Typography } from '@mui/material'
import { styled } from '@mui/system'

export const HeroLinkWrapper = styled(Box)`
   margin: 24px 0 0 0;
   cursor: default;
   display: flex;
   flex-direction: column;
   align-items: center;
   z-index: 10;
`

export const HeroLinkTitle = styled(Typography)`
   color: ${({ theme }) => theme.palette.white.primary};
`
export const HeroLinkLabel = styled(Typography)`
   margin: 4px 0 0 0;
   color: ${({ theme }) => theme.palette.white.primary};
   font-size: 18px;
   font-weight: 600;
`
export const HeroLinkContent = styled(Box)`
   display: flex;
   align-items: center;
   justify-content: space-between;
   margin: 8px 0 0 0;
   cursor: pointer;
`

export const DashboardIcoWrapper = styled(Box)`
   cursor: pointer;
   display: flex;
   align-items: center;
   justify-content: center;
   gap: 4px;
`
