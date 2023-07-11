import {
   selectInterlocutorLoading,
   selectMessages,
} from '../../../../store/slices/messageSlice'
import { getIsSearchBar } from '../../../../store/slices/searchSlice'
import { useAppSelector, useScrollToBottom } from '../../../../hooks'
import { HomeContext } from '../../../../pages/Home/HomeContext'
import TypingIndicator from '../../../common/TypingIndicator'
import { IGlobalState } from '../../../../models/storeModels'
import { BgWrapper, ConversationContainer } from './styles'
import ConversationInput from '../ConversationInput'
import React, { useContext, useEffect } from 'react'
import { useIsFirstRender } from 'usehooks-ts'
import Message from '../../../Message'

const ConversationContent = () => {
   const { createRef } = useContext(HomeContext)
   const list = useAppSelector((state: IGlobalState) => selectMessages(state))
   const loading = useAppSelector((state: IGlobalState) =>
      selectInterlocutorLoading(state)
   )
   const isSearchBar: boolean = useAppSelector((state: IGlobalState) =>
      getIsSearchBar(state)
   )
   const [containerRef, scrollToBottom] = useScrollToBottom()
   const isFirstRender = useIsFirstRender()

   useEffect(() => {
      scrollToBottom()
   }, [scrollToBottom, loading])

   return (
      <BgWrapper>
         <ConversationContainer ref={containerRef} isSearchBar={isSearchBar}>
            {list.map((msg) => (
               <Message
                  key={msg.id}
                  content={msg.text}
                  id={msg.id}
                  role={msg.role}
                  date={msg.createdAt}
                  ref={createRef(msg.id)}
               />
            ))}
            {loading && !isFirstRender && <TypingIndicator type={'variant1'} />}
            <ConversationInput />
         </ConversationContainer>
      </BgWrapper>
   )
}

export default ConversationContent
