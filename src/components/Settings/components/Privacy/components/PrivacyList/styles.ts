import { ReactComponent as Security } from '@material-design-icons/svg/outlined/lock.svg'
import { ReactComponent as Key } from '@material-design-icons/svg/outlined/key.svg'

import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const PrivacyListContainer = styled(Box)``

export const KeyIco = styled(Key)`
   fill: ${({ theme }) => theme.palette.coral.primary};
   margin: 0 2px 0 0;
`
export const SecurityIco = styled(Security)`
   fill: ${({ theme }) => theme.palette.coral.primary};
   margin: 0 2px 0 0;
`
