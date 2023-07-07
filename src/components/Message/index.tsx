import { selectedConversationId } from '../../store/slices/conversationSlice'
import { removeMessage } from '../../store/slices/messageSlice'
import { IGlobalState } from '../../models/storeModels'
import { MsgContainer, MsgWrapper } from './styles'
import { useAppDispatch } from '../../hooks'
import { formattedDate } from '../../utils'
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

      const dispatch = useAppDispatch()

      const handleDelete = () => {
         if (conversationId && id) {
            dispatch(removeMessage({ conversationId, messageId: id }))
         }
      }

      return (
         <MsgWrapper role={role}>
            <MsgContainer>
               <Typography variant="body1">{content}</Typography>
               <Typography variant="subtitle1" sx={{ textAlign: 'right' }}>
                  {formattedDate(date)}
               </Typography>
            </MsgContainer>
            {/*<Button onClick={handleDelete}>delete</Button>*/}
         </MsgWrapper>
      )
   }
)

export default Message
