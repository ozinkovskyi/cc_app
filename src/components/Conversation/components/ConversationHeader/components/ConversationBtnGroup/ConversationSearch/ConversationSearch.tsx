import { toggleSearchBar } from '../../../../../../../store/slices/messageSlice'
import { useAppDispatch } from '../../../../../../../hooks'
import { IconButton } from '@mui/material'
import { SearchIco } from './styles'
import React from 'react'

const ConversationSearch = () => {
   const dispatch = useAppDispatch()

   const handleToggle = () => {
      dispatch(toggleSearchBar(true))
   }
   return (
      <IconButton onClick={handleToggle}>
         <SearchIco />
      </IconButton>
   )
}

export default ConversationSearch
