import { InputAdornment } from '@mui/material'

import {
   getConversationSearchText,
   setFilteredConversationList,
   updateConversationSearchText,
} from '../../../../../../../../store/slices/searchSlice'
import { IConversation } from '../../../../../../../../models/storeModels/IConveration'
import { useAppDispatch, useAppSelector } from '../../../../../../../../hooks'
import { IGlobalState } from '../../../../../../../../models/storeModels'
import React, { ChangeEvent, useEffect } from 'react'
import { SearchIco, SearchInput } from './styles'
import { CombinedState } from '@reduxjs/toolkit'
import { useTranslation } from 'react-i18next'
import { shallowEqual } from 'react-redux'

const SidebarSearch: React.FC = () => {
   const searchText: string = useAppSelector(
      getConversationSearchText,
      shallowEqual
   )
   const list = useAppSelector(
      (state: CombinedState<IGlobalState>) => state.conversation.list,
      shallowEqual
   )
   const filteredList = list.filter((conversation: IConversation) =>
      conversation.interlocutor.name
         .toLowerCase()
         .includes(searchText.toLowerCase())
   )
   const dispatch = useAppDispatch()
   const { t } = useTranslation()

   useEffect(() => {
      dispatch(setFilteredConversationList(filteredList))
   }, [dispatch, filteredList])

   const handleConversationSearch = (
      e: ChangeEvent<HTMLInputElement>
   ): void => {
      dispatch(updateConversationSearchText(e.target.value))
   }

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
         placeholder={t('common.search')}
      />
   )
}

export default SidebarSearch
