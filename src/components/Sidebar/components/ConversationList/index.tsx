import { selectConversation } from '../../../../store/slices/conversationSlice'
import { IConversation } from '../../../../models/storeModels/IConveration'
import ConversationListItem from './components/ConversationListItem'
import { useAppDispatch, useAppSelector } from '../../../../hooks'
import { IGlobalState } from '../../../../models/storeModels'
import { CombinedState } from '@reduxjs/toolkit'
import React from 'react'

const ConversationList: React.FC = () => {
   const list = useAppSelector(
      (state: CombinedState<IGlobalState>) => state.conversation.list
   )

   return (
      <>
         {list.map((item: IConversation, i: number) => (
            <React.Fragment key={i}>
               <ConversationListItem
                  conversationId={item.id}
                  src={item.interlocutor.img}
                  name={item.interlocutor.name}
                  content={item.interlocutor.name}
               />
            </React.Fragment>
         ))}
      </>
   )
}

export default ConversationList
