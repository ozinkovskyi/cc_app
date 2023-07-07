import { IConversation } from '../../../../models/storeModels/IConveration'
import ConversationListItem from './components/ConversationListItem'
import { IGlobalState } from '../../../../models/storeModels'
import { ConversationListContainer } from './styles'
import { useAppSelector } from '../../../../hooks'
import { CombinedState } from '@reduxjs/toolkit'
import React from 'react'

const ConversationList: React.FC = () => {
   const list = useAppSelector(
      (state: CombinedState<IGlobalState>) => state.conversation.list
   )
   return (
      <ConversationListContainer>
         {list.map((conversation: IConversation) => (
            <React.Fragment key={conversation.id}>
               <ConversationListItem {...conversation} />
            </React.Fragment>
         ))}
      </ConversationListContainer>
   )
}

export default ConversationList
