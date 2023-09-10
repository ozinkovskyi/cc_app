import { getConversationFilteredList } from '../../../../../../store/slices/searchSlice'
import { IConversation } from '../../../../../../models/storeModels/IConveration'
import ConversationsListItem from './components/ConversationListItem'
import useScrollable from '../../../../../../hooks/useScrollable'
import { useAppSelector } from '../../../../../../hooks'
import { ConversationListContainer } from './styles'
import { shallowEqual } from 'react-redux'
import React, { useRef } from 'react'

const ConversationsList: React.FC = () => {
   const containerRef = useRef<HTMLElement>(null)
   const canScroll = useScrollable(containerRef)
   const filteredList = useAppSelector(
      getConversationFilteredList,
      shallowEqual
   )

   return (
      <ConversationListContainer canScroll={canScroll} ref={containerRef}>
         {filteredList.map((conversation: IConversation) => (
            <ConversationsListItem key={conversation.id} {...conversation} />
         ))}
      </ConversationListContainer>
   )
}

export default ConversationsList
