import { selectedConversationId } from '../../store/slices/conversationSlice'
import { getMessageSearchText } from '../../store/slices/searchSlice'
import { formattedDate, highlightSearchText } from '../../utils'
import { removeMessage } from '../../store/slices/messageSlice'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { IGlobalState } from '../../models/storeModels'
import { MsgContainer, MsgWrapper } from './styles'
import { Typography } from '@mui/material'
import { useSelector } from 'react-redux'
import React, { forwardRef } from 'react'

interface MessageProps {
   content: string
   id: string
   role: 'user' | 'assistant' | 'system'
   date: string
   onClick?: () => void
}

const Message = forwardRef<HTMLDivElement, MessageProps>(
   ({ content, id, role, date, onClick }, ref) => {
      const conversationId = useSelector((state: IGlobalState) =>
         selectedConversationId(state)
      )
      const searchText: string = useAppSelector((state: IGlobalState) =>
         getMessageSearchText(state)
      )

      const dispatch = useAppDispatch()

      const handleDelete = () => {
         if (conversationId && id) {
            dispatch(removeMessage({ conversationId, messageId: id }))
         }
      }

      return (
         <MsgWrapper role={role} ref={ref} onClick={onClick}>
            <MsgContainer>
               <Typography variant="body1">
                  {searchText
                     ? highlightSearchText(content, searchText)
                     : content}
               </Typography>
               <Typography variant="subtitle1" sx={{ textAlign: 'right' }}>
                  {formattedDate(date)}
               </Typography>
            </MsgContainer>
         </MsgWrapper>
      )
   }
)

Message.displayName = 'Message'

export default Message
