import { addConversation } from '../../../store/slices/conversationSlice'
import React, { ChangeEvent, FormEvent, useState } from 'react'
import { Button, TextField } from '@mui/material'
import { useAppDispatch } from '../../../hooks'

const ConversationModal = () => {
   const [interlocutor, setInterlocutor] = useState<string>('')
   const dispatch = useAppDispatch()

   const createConversation = (e: FormEvent): void => {
      e.preventDefault()
      if (interlocutor) {
         dispatch(addConversation(interlocutor)).then(() => setInterlocutor(''))
      }
   }
   const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      setInterlocutor(e.target.value)
   }
   return (
      <div>
         <h4>ConversationModal</h4>
         <TextField
            label="Interlocutor"
            variant="outlined"
            value={interlocutor}
            onChange={handleChange}
         />
         <Button onClick={createConversation}>create</Button>
      </div>
   )
}

export default ConversationModal
