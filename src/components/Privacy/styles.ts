import { MainSettingsContainer } from '../Settings/components/MainSettings/styles'
import { ScrollContainer } from '../common/styles'
import { styled } from '@mui/system'

export const PrivacyContainer = styled(MainSettingsContainer)<{
   hidden: boolean
}>``

export const ScrollPrivacyContainer = styled(ScrollContainer)<{
   canScroll: boolean
}>`
   box-sizing: border-box;
   margin-right: ${({ canScroll }) => (canScroll ? '-8px' : '0')};
`
