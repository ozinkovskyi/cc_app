import { InputAdornment } from '@mui/material'

import { SearchIco, SearchInput } from './styles'
import React from 'react'

const SidebarSearch = () => {
   return (
      <SearchInput
         disableUnderline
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
