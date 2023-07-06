import {
   addMessage,
   fetchMessages,
   getInterlocutorResponse,
   selectLoading,
   selectMessages,
} from '../../store/slices/messageSlice'
import {
   BgWrapper,
   ConversationContainer,
   ConversationInput,
   ConversationWrapper,
   SendBtn,
} from './styles'
import { selectedConversationId } from '../../store/slices/conversationSlice'
import ConversationHeader from './components/ConversationHeader'
import React, { ChangeEvent, useEffect, useState } from 'react'
import { IGlobalState } from '../../models/storeModels'
import { useAppDispatch } from '../../hooks'
import { useSelector } from 'react-redux'
import Message from '../Message/Message'

const Conversation: React.FC = () => {
   const [messageContent, setMessageContent] = useState<string>('')
   const list = useSelector((state: IGlobalState) => selectMessages(state))
   const loading = useSelector((state: IGlobalState) => selectLoading(state))
   const conversationId = useSelector((state: IGlobalState) =>
      selectedConversationId(state)
   )

   const dispatch = useAppDispatch()

   useEffect(() => {
      if (conversationId) {
         dispatch(fetchMessages(conversationId))
      }
   }, [dispatch, conversationId])

   const handleMessageSubmit = () => {
      if (messageContent && conversationId) {
         dispatch(addMessage({ conversationId, text: messageContent }))
            .then(() => {
               dispatch(
                  getInterlocutorResponse({
                     conversationId,
                     text: messageContent,
                  })
               )
            })
            .finally(() => {
               setMessageContent('')
            })
      }
   }

   const handleMessageChange = (event: ChangeEvent<HTMLInputElement>) => {
      setMessageContent(event.target.value)
   }

   return (
      <ConversationWrapper>
         <ConversationHeader />
         <BgWrapper>
            <ConversationContainer>
               <Message content={'msg.text'} id={'dsdsd'} role={'user'} />
               <Message
                  content={'msg.text'}
                  id={'dsddsdsd'}
                  role={'assistant'}
               />
               <Message
                  content={'msg.text'}
                  id={'dsddsdsd'}
                  role={'assistant'}
               />
               <Message content={'msg.text'} id={'dsdsd'} role={'user'} />
               <Message content={'msg.text'} id={'dsdsd'} role={'user'} />
               <Message content={'msg.text'} id={'dsdsd'} role={'user'} />{' '}
               <Message content={'msg.text'} id={'dsdsd'} role={'user'} />
               <Message
                  content={'msg.text'}
                  id={'dsddsdsd'}
                  role={'assistant'}
               />
               <Message
                  content={'msg.text'}
                  id={'dsddsdsd'}
                  role={'assistant'}
               />
               <Message content={'msg.text'} id={'dsdsd'} role={'user'} />
               <Message content={'msg.text'} id={'dsdsd'} role={'user'} />
               <Message content={'msg.text'} id={'dsdsd'} role={'user'} />{' '}
               <Message content={'msg.text'} id={'dsdsd'} role={'user'} />
               <Message
                  content={'msg.text'}
                  id={'dsddsdsd'}
                  role={'assistant'}
               />
               <Message
                  content={'msg.text'}
                  id={'dsddsdsd'}
                  role={'assistant'}
               />
               <Message content={'msg.text'} id={'dsdsd'} role={'user'} />
               <Message content={'msg.text'} id={'dsdsd'} role={'user'} />
               <Message content={'msg.text'} id={'dsdsd'} role={'user'} />
               {list.map((msg, i) => (
                  <React.Fragment key={i}>
                     <Message content={msg.text} id={msg.id} role={msg.role} />
                  </React.Fragment>
               ))}
               <ConversationInput
                  disableUnderline
                  placeholder="Send a message…"
                  value={messageContent}
                  onChange={handleMessageChange}
               />
               <SendBtn onClick={handleMessageSubmit} isShow={!!messageContent}>
                  Send
               </SendBtn>
            </ConversationContainer>
         </BgWrapper>
      </ConversationWrapper>
   )
}

export default Conversation
