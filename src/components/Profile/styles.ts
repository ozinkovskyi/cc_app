import { MainSettingsContainer } from '../Settings/components/MainSettings/styles'
import { ScrollContainer } from '../common/styles'
import { styled } from '@mui/system'

export const ProfileContainer = styled(MainSettingsContainer)<{
   hidden: boolean
}>``

export const ScrollProfileContainer = styled(ScrollContainer)<{
   canScroll: boolean
}>`
   margin-right: ${({ canScroll }) => (canScroll ? '-8px' : '0')};
`
