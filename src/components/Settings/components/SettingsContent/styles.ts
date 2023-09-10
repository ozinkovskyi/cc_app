import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const SettingsContentWrapper = styled(Box)`
   display: flex;
   flex-direction: column;
   width: 100%;
   box-sizing: border-box;
   margin: 0 0 8px 0;
`

export const SettingsAvatarContainer = styled(Box)`
   background: grey;
   flex-direction: column;
   min-height: 400px;
   border-radius: 16px;
   width: inherit;
   box-sizing: border-box;
`

export const SettingsNameContainer = styled(Box)`
   box-sizing: border-box;
   display: flex;
   padding: 12px 16px;
`
