import { ConversationContainer, DialogInput, SendBtn } from './styles'
import React, { useState, ChangeEvent } from 'react'
import Message from '../Message/Message'

const Conversation: React.FC = () => {
   const [messageText, setMessageText] = useState<string>('')
   const [messages, setMessages] = useState<string[]>([])

   const handleMessageSubmit = () => {
      if (messageText) {
         setMessages((prev) => [...prev, messageText])
         setMessageText('')
      }
   }

   const handleMessageChange = (event: ChangeEvent<HTMLInputElement>) => {
      setMessageText(event.target.value)
   }

   return (
      <ConversationContainer>
         {messages.map((msg, i) => (
            <React.Fragment key={i}>
               <Message text={msg} />
            </React.Fragment>
         ))}
         <DialogInput
            placeholder="Send a message…"
            value={messageText}
            onChange={handleMessageChange}
         />
         <SendBtn onClick={handleMessageSubmit}>Send</SendBtn>
      </ConversationContainer>
   )
}

export default Conversation
