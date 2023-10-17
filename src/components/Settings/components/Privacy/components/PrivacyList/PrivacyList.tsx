import SettingsListItem from '../../../SettingsList/components/SettingsListItem'

import {
   toggleChangePass,
   toggleIsMFA,
} from '../../../../../../store/slices/settingsSlice'
import { KeyIco, PrivacyListContainer, SecurityIco } from './styles'
import { IMenuItem } from '../../../SettingsList/SettingsList'
import { useAppDispatch } from '../../../../../../hooks'
import { useTranslation } from 'react-i18next'
import React from 'react'

const PrivacyList = () => {
   const { t } = useTranslation()
   const dispatch = useAppDispatch()

   const schema: IMenuItem[] = [
      {
         icon: <KeyIco />,
         text: t('privacy.change_pass'),
         onClick: () => dispatch(toggleChangePass(true)),
      },
      //TODO:: Temporary mock
      // {
      //    icon: <SecurityIco />,
      //    text: t('privacy.MFA'),
      //    onClick: () => dispatch(toggleIsMFA(true)),
      // },
   ]
   return (
      <PrivacyListContainer>
         {schema.map(({ text, icon, onClick }: IMenuItem, i) => (
            <SettingsListItem
               text={text}
               icon={icon}
               onClick={onClick}
               key={i}
            />
         ))}
      </PrivacyListContainer>
   )
}

export default PrivacyList
