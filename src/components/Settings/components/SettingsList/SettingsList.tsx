import {
   BugReportIco,
   FileIco,
   LanguageIco,
   SecurityIco,
   SettingsListContainer,
} from './styles'
import {
   toggleLanguage,
   togglePrivacy,
} from '../../../../store/slices/settingsSlice'
import { ModalTypes } from '../../../../models/storeModels/IModal'
import SettingsDeleteItem from './components/SettingsDeleteItem'
import { openModal } from '../../../../store/slices/modalSlice'
import SettingsListItem from './components/SettingsListItem'
import { ROUTES } from '../../../../models/router/IRoute'
import { useAppDispatch } from '../../../../hooks'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import React, { ReactElement } from 'react'

export interface IMenuItem {
   icon: ReactElement
   text: string
   onClick: () => void
}
const SettingsList = () => {
   const { t } = useTranslation()
   const dispatch = useAppDispatch()
   const navigate = useNavigate()
   const handleBugReportModal = () => {
      dispatch(
         openModal({
            open: true,
            type: ModalTypes.BUG_REPORT,
            modalBody: {
               title: t('modals.report_bug.title'),
               children: t('modals.report_bug.subtitle'),
            },
         })
      )
   }

   const schema: IMenuItem[] = [
      {
         icon: <SecurityIco />,
         text: t('settings.privacy_and_security'),
         onClick: () => dispatch(togglePrivacy(true)),
      },
      {
         icon: <LanguageIco />,
         text: t('settings.language'),
         onClick: () => dispatch(toggleLanguage(true)),
      },
      {
         icon: <BugReportIco />,
         text: t('settings.report_bug'),
         onClick: handleBugReportModal,
      },
      {
         icon: <FileIco />,
         text: t('settings.terms_of_use'),
         onClick: () => navigate(ROUTES.TERMS),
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
         <SettingsDeleteItem />
      </SettingsListContainer>
   )
}

export default SettingsList
