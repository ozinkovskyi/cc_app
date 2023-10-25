import { ReactComponent as BugReport } from '@material-design-icons/svg/outlined/bug_report.svg'
import { ReactComponent as Language } from '@material-design-icons/svg/outlined/translate.svg'
import { ReactComponent as Security } from '@material-design-icons/svg/outlined/lock.svg'
import { ReactComponent as File } from '@material-design-icons/svg/outlined/policy.svg'
import { ReactComponent as Delete } from '@material-design-icons/svg/filled/delete.svg'

import { styled } from '@mui/system'
import { Box } from '@mui/material'

export const SettingsListContainer = styled(Box)``

export const SecurityIco = styled(Security)`
   fill: ${({ theme }) => theme.palette.coral.primary};
`
export const LanguageIco = styled(Language)`
   fill: ${({ theme }) => theme.palette.coral.primary};
`
export const BugReportIco = styled(BugReport)`
   fill: ${({ theme }) => theme.palette.coral.primary};
`

export const FileIco = styled(File)`
   fill: ${({ theme }) => theme.palette.coral.primary};
`

export const DeleteIco = styled(Delete)`
   fill: ${({ theme }) => theme.palette.coral.primary};
`
