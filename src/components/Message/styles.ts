import { Role } from '../../models/storeModels/IMessage'
import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const MsgContainer = styled(Box)`
   display: flex;
   max-width: 480px;
   flex-direction: column;
   border-radius: 16px;
   padding: 8px 16px;
   background-color: ${({ theme }) => theme.palette.blue.primary};
`

export const MsgWrapper = styled(Box)<{ role: Role }>`
   margin: 2px 0;
   box-sizing: border-box;
   display: inline-flex;
   align-items: ${({ role }) => (role === 'user' ? 'flex-end' : 'flex-start')};
   justify-content: ${({ role }) =>
      role === 'user' ? 'flex-end' : 'flex-start'};
`
