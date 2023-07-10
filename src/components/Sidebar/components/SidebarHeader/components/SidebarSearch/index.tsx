import { InputAdornment } from '@mui/material'

import { SidebarContext } from '../../../../context'
import { SearchIco, SearchInput } from './styles'
import React, { useContext } from 'react'

const SidebarSearch = () => {
   const { searchText, handleConversationSearch } = useContext(SidebarContext)

   return (
      <SearchInput
         onChange={handleConversationSearch}
         disableUnderline
         value={searchText}
         startAdornment={
            <InputAdornment position="start">
               <SearchIco />
            </InputAdornment>
         }
         placeholder="Search"
      />
   )
}

export default SidebarSearch
