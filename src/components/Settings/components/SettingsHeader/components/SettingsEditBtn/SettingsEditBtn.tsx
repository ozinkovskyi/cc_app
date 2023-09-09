import { toggleProfile } from '../../../../../../store/slices/settingsSlice'
import { useAppDispatch } from '../../../../../../hooks'
import { EditBtn, EditIco } from './styles'
import React from 'react'

const SettingsEditBtn = () => {
   const dispatch = useAppDispatch()

   const handleClick = () => {
      dispatch(toggleProfile(true))
   }
   return (
      <EditBtn onClick={handleClick}>
         <EditIco />
      </EditBtn>
   )
}

export default SettingsEditBtn
