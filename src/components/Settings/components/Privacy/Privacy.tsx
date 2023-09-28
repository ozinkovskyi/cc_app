import {
   getIsChangePass,
   getIsMFA,
   getIsPrivacy,
   togglePrivacy,
} from '../../../../store/slices/settingsSlice'
import { useAppDispatch, useAppSelector } from '../../../../hooks'
import PrivacyList from './components/PrivacyList'
import { useTranslation } from 'react-i18next'
import Sidebar from '../../../common/Sidebar'
import { shallowEqual } from 'react-redux'
import React from 'react'

const Privacy: React.FC = React.memo(() => {
   const { t } = useTranslation()
   const dispatch = useAppDispatch()
   const isMFA: boolean = useAppSelector(getIsMFA, shallowEqual)
   const isChangePass: boolean = useAppSelector(getIsChangePass, shallowEqual)
   const isPrivacy: boolean = useAppSelector(getIsPrivacy, shallowEqual)
   const hidden = !isPrivacy || isMFA || isChangePass

   const handleClick = () => {
      dispatch(togglePrivacy(false))
   }
   return (
      <Sidebar
         isShow={isPrivacy}
         hidden={hidden}
         child={<PrivacyList />}
         title={t('settings.privacy_and_security')}
         callback={handleClick}
      />
   )
})

export default Privacy
