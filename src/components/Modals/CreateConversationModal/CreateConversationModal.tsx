import {
   ConversationCreateBtn,
   ConversationInputWrapper,
   ConversationModalContainer,
   ConversationModalInput,
} from './styles'
import React, {
   ChangeEvent,
   FormEvent,
   useEffect,
   useRef,
   useState,
} from 'react'
import { addConversation } from '../../../store/slices/conversationSlice'
import AnalyticsService from '../../../services/analyticsService'
import { useAppDispatch, useAppSelector } from '../../../hooks'
import { closeModal } from '../../../store/slices/modalSlice'
import { InteractionEvents } from '../../../models/analitycs'
import { IGlobalState } from '../../../models/storeModels'
import { ModalLine } from '../common/styles'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'

const CreateConversationModal = () => {
   const inputRef = useRef<HTMLInputElement>(null)
   const modal = useAppSelector(
      (state: IGlobalState) => state.modal,
      shallowEqual
   )

   const handleClose = () => {
      dispatch(closeModal())
   }
   const [interlocutor, setInterlocutor] = useState<string>('')
   const dispatch = useAppDispatch()

   useEffect(() => {
      if (inputRef.current) {
         inputRef.current.focus()
      }
   }, [])

   const createConversation = (e: FormEvent): void => {
      e.preventDefault()
      if (interlocutor) {
         dispatch(addConversation(interlocutor)).finally(() => {
            setInterlocutor('')
            AnalyticsService.track(
               InteractionEvents.CTA_CONVERSATION_CREATED,
               {}
            )
            handleClose()
         })
      }
   }
   const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      setInterlocutor(e.target.value)
   }

   const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter') {
         event.preventDefault()
         createConversation(event)
      }
   }
   return (
      <ConversationModalContainer>
         <Typography variant="h2">{modal.modalBody.title}</Typography>
         <ModalLine />
         <Typography variant="body2">{modal.modalBody.children}</Typography>

         <ConversationInputWrapper>
            <ConversationModalInput
               disableUnderline
               value={interlocutor}
               onChange={handleChange}
               inputRef={inputRef}
               onKeyDown={handleKeyDown}
            />
            <ConversationCreateBtn onClick={createConversation}>
               <Typography variant="button">create</Typography>
            </ConversationCreateBtn>
         </ConversationInputWrapper>
      </ConversationModalContainer>
   )
}

export default CreateConversationModal
