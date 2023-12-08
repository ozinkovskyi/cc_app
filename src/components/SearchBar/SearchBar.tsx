import {
   CloseIco,
   CountContainer,
   SearchBarContainer,
   SearchBarContentContainer,
   SearchBarHeaderContainer,
   SearchInput,
} from './styles'
import {
   getIsSearchBar,
   selectSearchText,
   toggleSearchBar,
   updateMessageSearchText,
} from '../../store/slices/searchSlice'
import React, { ChangeEvent, useContext, useEffect, useRef } from 'react'
import { selectMessages } from '../../store/slices/messageSlice'
import AnalyticsService from '../../services/analyticsService'
import { IMessage } from '../../models/storeModels/IMessage'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { HomeContext } from '../../pages/Home/HomeContext'
import { SearchEvents } from '../../models/analitycs'
import { useTranslation } from 'react-i18next'
import { IconButton } from '@mui/material'
import { shallowEqual } from 'react-redux'
import { useSpring } from 'react-spring'
import Message from '../Message'

const SearchBar: React.FC = () => {
   const inputRef = useRef<HTMLInputElement>(null)
   const isSearchBar: boolean = useAppSelector(getIsSearchBar, shallowEqual)
   const searchText: string = useAppSelector(selectSearchText, shallowEqual)
   const list: IMessage[] = useAppSelector(selectMessages, shallowEqual)
   const { scrollToRef } = useContext(HomeContext)
   const springProps = useSpring({
      opacity: isSearchBar ? 1 : 0,
      left: isSearchBar ? '0%' : '-5%',
   })
   const dispatch = useAppDispatch()
   const { t } = useTranslation()

   useEffect(() => {
      if (isSearchBar && inputRef.current) {
         inputRef.current.focus()
      }
   }, [isSearchBar])

   const handleMessageSearch = (e: ChangeEvent<HTMLInputElement>): void => {
      dispatch(updateMessageSearchText(e.target.value))
   }

   const handleToggle = () => {
      dispatch(toggleSearchBar(false))
      dispatch(updateMessageSearchText(''))
      AnalyticsService.track(SearchEvents.SEARCHBAR_CLOSED, {})
   }

   const filteredMessageList: IMessage[] = list.filter((msg: IMessage) =>
      msg.text.toLowerCase().includes(searchText.toLowerCase())
   )
   return (
      <SearchBarContainer hidden={!isSearchBar} style={springProps}>
         <SearchBarHeaderContainer>
            <IconButton onClick={handleToggle}>
               <CloseIco />
            </IconButton>
            <SearchInput
               onChange={handleMessageSearch}
               disableUnderline
               placeholder={t('common.search')}
               value={searchText}
               inputRef={inputRef}
            />
         </SearchBarHeaderContainer>
         <SearchBarContentContainer>
            <CountContainer variant={'body2'}>
               {filteredMessageList.length && searchText
                  ? `${filteredMessageList.length} ${
                       filteredMessageList.length === 1
                          ? t('search.found')
                          : t('search.found_plural')
                    } `
                  : t('search.empty')}
            </CountContainer>
            {searchText &&
               filteredMessageList.map((msg) => (
                  <Message
                     key={msg.id}
                     content={msg.text}
                     id={msg.id}
                     role={msg.role}
                     date={msg.createdAt}
                     onClick={() => scrollToRef(msg.id)}
                  />
               ))}
         </SearchBarContentContainer>
      </SearchBarContainer>
   )
}

export default SearchBar
