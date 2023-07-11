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
   getMessageSearchText,
   toggleSearchBar,
   updateMessageSearchText,
} from '../../store/slices/searchSlice'
import { selectMessages } from '../../store/slices/messageSlice'
import { IMessage } from '../../models/storeModels/IMessage'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { HomeContext } from '../../pages/Home/HomeContext'
import { IGlobalState } from '../../models/storeModels'
import React, { ChangeEvent, useContext } from 'react'
import { IconButton } from '@mui/material'
import Message from '../Message'

const SearchBar: React.FC = () => {
   const searchText: string = useAppSelector((state: IGlobalState) =>
      getMessageSearchText(state)
   )
   const list: IMessage[] = useAppSelector((state: IGlobalState) =>
      selectMessages(state)
   )
   const isSearchBar: boolean = useAppSelector((state: IGlobalState) =>
      getIsSearchBar(state)
   )
   //TODO:: replace method scrollToRef
   const { scrollToRef } = useContext(HomeContext)

   const dispatch = useAppDispatch()

   const handleMessageSearch = (e: ChangeEvent<HTMLInputElement>): void => {
      dispatch(updateMessageSearchText(e.target.value))
   }

   const handleToggle = () => {
      dispatch(toggleSearchBar(false))
      dispatch(updateMessageSearchText(''))
   }

   const filteredMessageList: IMessage[] = list.filter((msg: IMessage) =>
      msg.text.toLowerCase().includes(searchText.toLowerCase())
   )
   return (
      <SearchBarContainer hidden={!isSearchBar}>
         <SearchBarHeaderContainer>
            <IconButton onClick={handleToggle}>
               <CloseIco />
            </IconButton>
            <SearchInput
               onChange={handleMessageSearch}
               disableUnderline
               placeholder="Search"
               value={searchText}
            />
         </SearchBarHeaderContainer>
         <SearchBarContentContainer>
            <CountContainer variant={'body2'}>
               {filteredMessageList.length && searchText
                  ? `${filteredMessageList.length} messages found`
                  : 'No messages found'}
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
