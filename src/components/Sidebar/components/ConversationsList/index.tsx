import { getConversationFilteredList } from '../../../../store/slices/searchSlice'
import { IConversation } from '../../../../models/storeModels/IConveration'
import ConversationsListItem from './components/ConversationListItem'
import { IGlobalState } from '../../../../models/storeModels'
import { ConversationListContainer } from './styles'
import { useAppSelector } from '../../../../hooks'
import React from 'react'

const ConversationsList: React.FC = () => {
   const filteredList = useAppSelector((state: IGlobalState) =>
      getConversationFilteredList(state)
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
