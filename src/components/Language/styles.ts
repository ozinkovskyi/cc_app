import { MainSettingsContainer } from '../Settings/components/MainSettings/styles'
import { ScrollContainer } from '../common/styles'
import { styled } from '@mui/system'

export const LanguageContainer = styled(MainSettingsContainer)<{
   hidden: boolean
}>``

export const ScrollLanguageContainer = styled(ScrollContainer)<{
   canScroll: boolean
}>`
   box-sizing: border-box;
   margin-right: ${({ canScroll }) => (canScroll ? '-8px' : '0')};
`
