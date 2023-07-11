import {
   CloseIco,
   SearchBarContainer,
   SearchBarContentContainer,
   SearchBarHeaderContainer,
   SearchInput,
} from './styles'
import {
   getIsSearchBar,
   selectMessages,
   toggleSearchBar,
} from '../../store/slices/messageSlice'
import { IMessage } from '../../models/storeModels/IMessage'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { IGlobalState } from '../../models/storeModels'
import React, { ChangeEvent, useState } from 'react'
import { IconButton } from '@mui/material'
import Message from '../Message'

const SearchBar: React.FC = () => {
   const [searchText, setSearchText] = useState<string>('')
   const list: IMessage[] = useAppSelector((state: IGlobalState) =>
      selectMessages(state)
   )
   const isSearchBar: boolean = useAppSelector((state: IGlobalState) =>
      getIsSearchBar(state)
   )
   const dispatch = useAppDispatch()

   const handleMessageSearch = (e: ChangeEvent<HTMLInputElement>): void => {
      setSearchText(e.target.value)
   }

   const handleToggle = () => {
      dispatch(toggleSearchBar(false))
      setSearchText('')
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
            {searchText &&
               filteredMessageList.map((msg) => (
                  <Message
                     key={msg.id}
                     content={msg.text}
                     id={msg.id}
                     role={msg.role}
                     date={msg.createdAt}
                     searchText={searchText}
                  />
               ))}
         </SearchBarContentContainer>
      </SearchBarContainer>
   )
}

export default SearchBar
