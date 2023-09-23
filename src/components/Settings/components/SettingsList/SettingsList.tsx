import {
   BugReportIco,
   FileIco,
   LanguageIco,
   SecurityIco,
   SettingsListContainer,
} from './styles'
import { toggleLanguage } from '../../../../store/slices/settingsSlice'
import { ModalTypes } from '../../../../models/storeModels/IModal'
import { openModal } from '../../../../store/slices/modalSlice'
import SettingsListItem from './components/SettingsListItem'
import { useAppDispatch } from '../../../../hooks'
import React, { ReactElement } from 'react'

export interface IMenuItem {
   icon: ReactElement
   text: string
   onClick: () => void
}
const SettingsList = () => {
   const dispatch = useAppDispatch()
   const handleBugReportModal = () => {
      dispatch(
         openModal({
            open: true,
            type: ModalTypes.BUG_REPORT,
            modalBody: {
               title: 'Report bug',
               children: 'Please detail your problem or provide feedback.',
            },
         })
      )
   }

   const schema: IMenuItem[] = [
      {
         icon: <SecurityIco />,
         text: 'Privacy and Security',
         onClick: () => null,
      },
      {
         icon: <LanguageIco />,
         text: 'Language',
         onClick: () => dispatch(toggleLanguage(true)),
      },
      {
         icon: <BugReportIco />,
         text: 'Report bug',
         onClick: handleBugReportModal,
      },
      {
         icon: <FileIco />,
         text: 'Terms of use',
         onClick: () => null,
      },
   ]

   return (
      <SettingsListContainer>
         {schema.map(({ text, icon, onClick }: IMenuItem, i) => (
            <SettingsListItem
               text={text}
               icon={icon}
               onClick={onClick}
               key={i}
            />
         ))}
      </SettingsListContainer>
   )
}

export default SettingsList
