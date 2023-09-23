import { toggleLanguage } from '../../../../../../store/slices/settingsSlice'
import { useAppDispatch } from '../../../../../../hooks'
import { ArrowBtn, BackArrow } from './styles'
import React from 'react'

const LanguageBackArrow = () => {
   const dispatch = useAppDispatch()
   const handleClick = () => {
      dispatch(toggleLanguage(false))
   }

   return (
      <ArrowBtn onClick={handleClick}>
         <BackArrow />
      </ArrowBtn>
   )
}

export default LanguageBackArrow
