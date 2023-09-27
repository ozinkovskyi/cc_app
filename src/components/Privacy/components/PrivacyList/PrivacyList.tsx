import SettingsListItem from '../../../Settings/components/SettingsList/components/SettingsListItem'

import { IMenuItem } from '../../../Settings/components/SettingsList/SettingsList'
import { KeyIco, PrivacyListContainer, SecurityIco } from './styles'
import { useTranslation } from 'react-i18next'
import React from 'react'

const PrivacyList = () => {
   const { t } = useTranslation()

   const schema: IMenuItem[] = [
      {
         icon: <KeyIco />,
         text: t('privacy.change_pass'),
         onClick: () => null,
      },
      {
         icon: <SecurityIco />,
         text: t('privacy.MFA'),
         onClick: () => null,
      },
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
