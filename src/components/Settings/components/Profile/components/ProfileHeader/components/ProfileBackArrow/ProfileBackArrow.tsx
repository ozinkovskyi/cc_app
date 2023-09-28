import { toggleProfile } from '../../../../../../../../store/slices/settingsSlice'
import { useAppDispatch } from '../../../../../../../../hooks'
import { ArrowBtn, BackArrow } from './styles'
import React from 'react'

const ProfileBackArrow = () => {
   const dispatch = useAppDispatch()
   const handleClick = () => {
      dispatch(toggleProfile(false))
   }

   return (
      <ArrowBtn onClick={handleClick}>
         <BackArrow />
      </ArrowBtn>
   )
}

export default ProfileBackArrow
