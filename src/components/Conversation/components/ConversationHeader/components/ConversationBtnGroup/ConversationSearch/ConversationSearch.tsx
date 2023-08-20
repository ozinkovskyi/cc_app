import { toggleSearchBar } from '../../../../../../../store/slices/searchSlice'
import AnalyticsService from '../../../../../../../services/analyticsService'
import { SearchEvents } from '../../../../../../../models/analitycs'
import { useAppDispatch } from '../../../../../../../hooks'
import { SearchButton, SearchIco } from './styles'
import React from 'react'

const ConversationSearch = () => {
   const dispatch = useAppDispatch()

   const handleToggle = () => {
      AnalyticsService.track(SearchEvents.SEARCHBAR_OPENED, {})
      dispatch(toggleSearchBar(true))
   }
   return (
      <SearchButton onClick={handleToggle}>
         <SearchIco />
      </SearchButton>
   )
}

export default ConversationSearch
