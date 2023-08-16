import { getConversationFilteredList } from '../../../../store/slices/searchSlice'
import { IConversation } from '../../../../models/storeModels/IConveration'
import ConversationsListItem from './components/ConversationListItem'
import { ConversationListContainer } from './styles'
import { useAppSelector } from '../../../../hooks'
import { shallowEqual } from 'react-redux'
import React from 'react'

const ConversationsList: React.FC = () => {
   const filteredList = useAppSelector(
      getConversationFilteredList,
      shallowEqual
   )

   return (
      <ConversationListContainer>
         {filteredList.map((conversation: IConversation) => (
            <ConversationsListItem key={conversation.id} {...conversation} />
         ))}
      </ConversationListContainer>
   )
}

export default ConversationsList
