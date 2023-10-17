import { Box, Typography } from '@mui/material'
import { styled } from '@mui/system'

export const HeroLinkWrapper = styled(Box)`
   margin: 24px 0 0 0;
   cursor: default;
   display: flex;
   flex-direction: column;
   align-items: center;
`

export const HeroLinkTitle = styled(Typography)`
   color: ${({ theme }) => theme.palette.white.secondary};
`
export const HeroLinkLabel = styled(Typography)`
   color: ${({ theme }) => theme.palette.white.secondary};
`
export const HeroLinkContent = styled(Box)`
   display: flex;
   align-items: center;
   justify-content: space-between;
   gap: 24px;
   margin: 16px 0 0 0;
`

export const DashboardIcoWrapper = styled(Box)`
   cursor: pointer;
   display: flex;
   align-items: center;
   justify-content: center;
   gap: 8px;
`
