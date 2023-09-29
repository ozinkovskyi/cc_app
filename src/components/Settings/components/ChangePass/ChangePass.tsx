import {
   getIsChangePass,
   toggleChangePass,
} from '../../../../store/slices/settingsSlice'
import { useAppDispatch, useAppSelector } from '../../../../hooks'
import ChangePassForm from './components/ChangePassForm'
import { useTranslation } from 'react-i18next'
import Sidebar from '../../../common/Sidebar'
import { shallowEqual } from 'react-redux'
import React from 'react'

const ChangePass = () => {
   const isChangePass: boolean = useAppSelector(getIsChangePass, shallowEqual)
   const { t } = useTranslation()
   const dispatch = useAppDispatch()
   const handleBack = () => {
      dispatch(toggleChangePass(false))
   }
   const child = <ChangePassForm />

   return (
      <Sidebar
         isShow={isChangePass}
         callback={handleBack}
         child={child}
         title={t('privacy.change_pass')}
         hidden={!isChangePass}
      />
   )
}

export default ChangePass
