import { selectedConversationId } from '../../store/slices/conversationSlice'
import { getMessageSearchText } from '../../store/slices/searchSlice'
import { formattedDate, highlightSearchText } from '../../utils'
import { removeMessage } from '../../store/slices/messageSlice'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { IGlobalState } from '../../models/storeModels'
import { MsgContainer, MsgWrapper } from './styles'
import { Typography } from '@mui/material'
import { useSelector } from 'react-redux'
import React from 'react'

interface MessageProps {
   content: string
   id: string
   role: 'user' | 'assistant' | 'system'
   date: string
}

const Message: React.FC<MessageProps> = React.memo(
   ({ content, id, role, date }) => {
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
         <MsgWrapper role={role}>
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

export default Message
