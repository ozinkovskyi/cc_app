import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const MsgContainer = styled(Box)`
   margin: 20px 0;
   padding: 16px 0;
   width: 768px;
   display: flex;
   flex-direction: column;
   color: ${({ theme }) => theme.palette.white.primary};
   align-items: ${({ role }) => (role === 'user' ? 'flex-end' : 'flex-start')};
`

export const MsgWrapper = styled(Box)`
   border: 1px solid ${({ theme }) => theme.palette.white.primary};
   width: 100%;
   display: flex;
   align-items: center;
   justify-content: center;
`
