import { toggleSettings } from '../../../../../../store/slices/settingsSlice'
import { useAppDispatch } from '../../../../../../hooks'
import { ArrowBtn, BackArrow } from './styles'
import React from 'react'

const SettingsBackArrow = () => {
   const dispatch = useAppDispatch()
   const handleClick = () => {
      dispatch(toggleSettings(false))
   }

   return (
      <ArrowBtn onClick={handleClick}>
         <BackArrow />
      </ArrowBtn>
   )
}

export default SettingsBackArrow
