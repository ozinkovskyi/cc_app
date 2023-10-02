import {
   getIsChangePass,
   toggleChangePass,
} from '../../../../store/slices/settingsSlice'
import { useAppDispatch, useAppSelector } from '../../../../hooks'
import ChangePassForm from './components/ChangePassForm'
import { useTranslation } from 'react-i18next'
import Sidebar from '../../../common/Sidebar'
import { shallowEqual } from 'react-redux'
import React, { useState } from 'react'

const ChangePass = () => {
   const isChangePass: boolean = useAppSelector(getIsChangePass, shallowEqual)
   const [currStep, setCurrStep] = useState<number>(1)

   const { t } = useTranslation()
   const dispatch = useAppDispatch()

   const handleBack = () => {
      dispatch(toggleChangePass(false))
      setCurrStep(1)
   }
   const child = (
      <ChangePassForm currStep={currStep} setCurrStep={setCurrStep} />
   )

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
