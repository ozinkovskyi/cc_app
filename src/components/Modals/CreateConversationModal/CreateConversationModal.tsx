import {
   CloseBtn,
   CloseIco,
   ConversationCreateBtn,
   ConversationInputWrapper,
   ConversationModalContainer,
   ConversationModalInput,
} from './styles'
import { addConversation } from '../../../store/slices/conversationSlice'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import React, { ChangeEvent, FormEvent, useState } from 'react'
import { closeModal } from '../../../store/slices/modalSlice'
import { IGlobalState } from '../../../models/storeModels'
import { Typography } from '@mui/material'

const CreateConversationModal = () => {
   const modal = useAppSelector((state: IGlobalState) => state.modal)

   const handleClose = () => {
      dispatch(closeModal())
   }
   const [interlocutor, setInterlocutor] = useState<string>('')
   const dispatch = useAppDispatch()

   const createConversation = (e: FormEvent): void => {
      e.preventDefault()
      if (interlocutor) {
         dispatch(addConversation(interlocutor)).finally(() => {
            setInterlocutor('')
            handleClose()
         })
      }
   }
   const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      setInterlocutor(e.target.value)
   }
   return (
      <ConversationModalContainer>
         <CloseBtn onClick={handleClose}>
            <CloseIco />
         </CloseBtn>
         <Typography variant="h3">{modal.modalBody.title}</Typography>
         <ConversationInputWrapper>
            <ConversationModalInput
               disableUnderline
               value={interlocutor}
               onChange={handleChange}
            />
            <ConversationCreateBtn onClick={createConversation}>
               <Typography variant="button">create</Typography>
            </ConversationCreateBtn>
         </ConversationInputWrapper>
      </ConversationModalContainer>
   )
}

export default CreateConversationModal
