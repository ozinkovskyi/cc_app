import { SettingsHeaderContainer, SettingsHeaderContentWrapper } from './styles'

import SettingsBackArrow from './components/SettingsBackArrow'
import SettingsMoreMenu from './components/SettingsMoreMenu'
import SettingsEditBtn from './components/SettingsEditBtn'
import { useTranslation } from 'react-i18next'
import { Typography } from '@mui/material'
import React from 'react'

const SidebarHeader = () => {
   const { t } = useTranslation()

   return (
      <SettingsHeaderContainer>
         <SettingsHeaderContentWrapper>
            <SettingsBackArrow />
            <Typography variant={'h3'}>{t('settings.title')}</Typography>
         </SettingsHeaderContentWrapper>
         <SettingsHeaderContentWrapper>
            {/*TODO:: Temporary mock*/}
            {/*<SettingsEditBtn />*/}
            <SettingsMoreMenu />
         </SettingsHeaderContentWrapper>
      </SettingsHeaderContainer>
   )
}

export default SidebarHeader
