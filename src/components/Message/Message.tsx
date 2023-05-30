import { MsgContainer, MsgWrapper } from './styles'
import React from 'react'

const Message = ({ text = 'template' }) => {
   return (
      <MsgWrapper>
         <MsgContainer>{text}</MsgContainer>
      </MsgWrapper>
   )
}

export default Message
