import { togglePrivacy } from '../../../../../../store/slices/settingsSlice'
import { useAppDispatch } from '../../../../../../hooks'
import { ArrowBtn, BackArrow } from './styles'
import React from 'react'

const PrivacyBackArrow = () => {
   const dispatch = useAppDispatch()
   const handleClick = () => {
      dispatch(togglePrivacy(false))
   }

   return (
      <ArrowBtn onClick={handleClick}>
         <BackArrow />
      </ArrowBtn>
   )
}

export default PrivacyBackArrow
