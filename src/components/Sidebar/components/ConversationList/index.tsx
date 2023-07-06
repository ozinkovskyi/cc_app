import { IConversation } from '../../../../models/storeModels/IConveration'
import ConversationListItem from './components/ConversationListItem'
import { IGlobalState } from '../../../../models/storeModels'
import { useAppSelector } from '../../../../hooks'
import { CombinedState } from '@reduxjs/toolkit'
import React from 'react'

const ConversationList: React.FC = () => {
   const list = useAppSelector(
      (state: CombinedState<IGlobalState>) => state.conversation.list
   )
   return (
      <>
         {list.map((conversation: IConversation, i: number) => (
            <React.Fragment key={i}>
               <ConversationListItem {...conversation} />
            </React.Fragment>
         ))}
      </>
   )
}

export default ConversationList
