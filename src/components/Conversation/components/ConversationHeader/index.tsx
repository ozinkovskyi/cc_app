import { selectedConversationId } from '../../../../store/slices/conversationSlice'
import ConversationHeaderInfo from './components/ConversationHeaderInfo'
import ConversationMobSearch from './components/ConversationMobSearch'
import { getIsMobSearch } from '../../../../store/slices/searchSlice'
import ConversationBtnGroup from './components/ConversationBtnGroup'
import { ConversationHeaderContainer } from './styles'
import { useAppSelector } from '../../../../hooks'
import { shallowEqual } from 'react-redux'
import React from 'react'

const ConversationHeader = () => {
   const conversationId = useAppSelector(selectedConversationId, shallowEqual)
   const isMobSearch: boolean = useAppSelector(getIsMobSearch, shallowEqual)

   if (!conversationId) return null

   return (
      <ConversationHeaderContainer>
         {isMobSearch ? (
            <ConversationMobSearch />
         ) : (
            <>
               <ConversationHeaderInfo />
               <ConversationBtnGroup />
            </>
         )}
      </ConversationHeaderContainer>
   )
}

export default ConversationHeader
