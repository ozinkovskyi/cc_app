import {
   ArrowBtn,
   ArrowsWrapper,
   ConversationSearchBarContainer,
   DownArrow,
   UpArrow,
} from './styles'
import React, { useCallback, useContext, useEffect, useState } from 'react'
import { selectSearchText } from '../../../../store/slices/searchSlice'
import { selectMessages } from '../../../../store/slices/messageSlice'
import { IMessage } from '../../../../models/storeModels/IMessage'
import { HomeContext } from '../../../../pages/Home/HomeContext'
import { useAppSelector } from '../../../../hooks'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'

const useFilteredMessages = (list: IMessage[], searchText: string) => {
   return list.filter((msg: IMessage) =>
      msg.text.toLowerCase().includes(searchText.toLowerCase())
   )
}

const ConversationSearchBar: React.FC = () => {
   const { scrollToRef } = useContext(HomeContext)
   const list = useAppSelector(selectMessages, shallowEqual)
   const searchText = useAppSelector(selectSearchText, shallowEqual)

   const [activeMessageIndex, setActiveMessageIndex] = useState(0)
   const filteredMessageList = useFilteredMessages(list, searchText)
   const handleUpArrowClick = useCallback(() => {
      if (activeMessageIndex > 0) {
         const newIndex = activeMessageIndex - 1
         setActiveMessageIndex(newIndex)
         scrollToRef(filteredMessageList[newIndex].id)
      } else {
         scrollToRef(filteredMessageList[activeMessageIndex].id)
      }
   }, [activeMessageIndex, filteredMessageList, scrollToRef])

   const handleDownArrowClick = useCallback(() => {
      if (activeMessageIndex < filteredMessageList.length - 1) {
         const newIndex = activeMessageIndex + 1
         setActiveMessageIndex(newIndex)
         scrollToRef(filteredMessageList[newIndex].id)
      }
   }, [activeMessageIndex, filteredMessageList, scrollToRef])

   const getDisplayText = () => {
      if (searchText) {
         return filteredMessageList.length
            ? `${Math.min(
                 activeMessageIndex + 1,
                 filteredMessageList.length
              )} of ${filteredMessageList.length}`
            : 'No message found'
      }
      return ''
   }

   useEffect(() => {
      setActiveMessageIndex(0)
   }, [searchText])

   return (
      <ConversationSearchBarContainer>
         <Typography variant="body2">{getDisplayText()}</Typography>
         <ArrowsWrapper>
            <ArrowBtn disabled={!searchText} onClick={handleUpArrowClick}>
               <UpArrow />
            </ArrowBtn>
            <ArrowBtn
               disabled={
                  !searchText ||
                  activeMessageIndex >= filteredMessageList.length - 1
               }
               onClick={handleDownArrowClick}
            >
               <DownArrow />
            </ArrowBtn>
         </ArrowsWrapper>
      </ConversationSearchBarContainer>
   )
}

export default ConversationSearchBar
