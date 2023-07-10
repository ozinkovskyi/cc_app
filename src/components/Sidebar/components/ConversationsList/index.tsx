import { IConversation } from '../../../../models/storeModels/IConveration'
import ConversationsListItem from './components/ConversationListItem'
import { ConversationListContainer } from './styles'
import { SidebarContext } from '../../context'
import React, { useContext } from 'react'

const ConversationsList: React.FC = () => {
   const { filteredList } = useContext(SidebarContext)

   return (
      <ConversationListContainer>
         {filteredList.map((conversation: IConversation) => (
            <React.Fragment key={conversation.id}>
               <ConversationsListItem {...conversation} />
            </React.Fragment>
         ))}
      </ConversationListContainer>
   )
}

export default ConversationsList
