import { selectMessages } from '../../../../store/slices/messageSlice'

import { IGlobalState } from '../../../../models/storeModels'
import { BgWrapper, ConversationContainer } from './styles'
import ConversationInput from '../ConversationInput'
import { useSelector } from 'react-redux'
import Message from '../../../Message'
import React from 'react'

const ConversationContent = () => {
   const list = useSelector((state: IGlobalState) => selectMessages(state))

   return (
      <BgWrapper>
         <ConversationContainer>
            {list.map((msg, i) => (
               <React.Fragment key={msg.id}>
                  <Message
                     content={msg.text}
                     id={msg.id}
                     role={msg.role}
                     date={msg.createdAt}
                  />
               </React.Fragment>
            ))}
            <ConversationInput />
         </ConversationContainer>
      </BgWrapper>
   )
}

export default ConversationContent
