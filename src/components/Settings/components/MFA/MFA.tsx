import { getIsMFA, toggleIsMFA } from '../../../../store/slices/settingsSlice'
import { useAppDispatch, useAppSelector } from '../../../../hooks'
import { useTranslation } from 'react-i18next'
import Sidebar from '../../../common/Sidebar'
import { shallowEqual } from 'react-redux'
import React from 'react'

const MFA = () => {
   const isMFA: boolean = useAppSelector(getIsMFA, shallowEqual)
   const { t } = useTranslation()
   const dispatch = useAppDispatch()
   const handleBack = () => {
      dispatch(toggleIsMFA(false))
   }
   const child = <div>test</div>

   return (
      <Sidebar
         isShow={isMFA}
         hidden={!isMFA}
         callback={handleBack}
         child={child}
         title={t('privacy.MFA')}
      />
   )
}

export default MFA
