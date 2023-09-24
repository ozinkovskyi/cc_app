import {
   getIsMobSearch,
   selectSearchText,
   toggleMobSearch,
   updateMessageSearchText,
} from '../../../../../../store/slices/searchSlice'
import { ConversationMobSearchWrapper, SearchInput, SearchIco } from './styles'
import AnalyticsService from '../../../../../../services/analyticsService'
import { useAppDispatch, useAppSelector } from '../../../../../../hooks'
import { SearchEvents } from '../../../../../../models/analitycs'
import React, { ChangeEvent, useEffect, useRef } from 'react'
import { ArrowWrapper, BackArrow } from '../../styles'
import { InputAdornment } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { shallowEqual } from 'react-redux'

const ConversationMobSearch = () => {
   const { t } = useTranslation()
   const dispatch = useAppDispatch()
   const inputRef = useRef<HTMLInputElement>(null)
   const searchText: string = useAppSelector(selectSearchText, shallowEqual)
   const isMobSearch: boolean = useAppSelector(getIsMobSearch, shallowEqual)

   const handleBack = () => {
      dispatch(toggleMobSearch(false))
      dispatch(updateMessageSearchText(''))
      AnalyticsService.track(SearchEvents.SEARCHBAR_CLOSED, {})
   }

   const handleMessageSearch = (e: ChangeEvent<HTMLInputElement>): void => {
      dispatch(updateMessageSearchText(e.target.value))
   }

   useEffect(() => {
      if (isMobSearch && inputRef.current) {
         inputRef.current.focus()
      }
   }, [isMobSearch])

   return (
      <ConversationMobSearchWrapper>
         <ArrowWrapper onClick={handleBack}>
            <BackArrow />
         </ArrowWrapper>
         <SearchInput
            onChange={handleMessageSearch}
            disableUnderline
            placeholder={t('common.search')}
            value={searchText}
            inputRef={inputRef}
            startAdornment={
               <InputAdornment position="start">
                  <SearchIco />
               </InputAdornment>
            }
         />
      </ConversationMobSearchWrapper>
   )
}

export default ConversationMobSearch
