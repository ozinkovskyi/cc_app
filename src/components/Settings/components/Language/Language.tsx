import {
   getIsLanguage,
   toggleLanguage,
} from '../../../../store/slices/settingsSlice'
import { useAppDispatch, useAppSelector } from '../../../../hooks'
import LanguageList from './components/LanguageList'
import { useTranslation } from 'react-i18next'
import Sidebar from '../../../common/Sidebar'
import { shallowEqual } from 'react-redux'
import React from 'react'

const Language: React.FC = React.memo(() => {
   const { t } = useTranslation()
   const dispatch = useAppDispatch()
   const isLanguage: boolean = useAppSelector(getIsLanguage, shallowEqual)

   const handleClick = () => {
      dispatch(toggleLanguage(false))
   }

   return (
      <Sidebar
         isShow={isLanguage}
         hidden={!isLanguage}
         child={<LanguageList />}
         title={t('settings.language')}
         callback={handleClick}
      />
   )
})

export default Language
