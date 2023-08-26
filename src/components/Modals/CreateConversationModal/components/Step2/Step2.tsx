import {
   addConversation,
   getSelectedInterlocutor,
   getSelectedInterlocutorName,
   selectInterlocutorsOptions,
} from '../../../../../store/slices/conversationSlice'
import ConversationOptionsItem from './components/ConversationOptionsItem/ConversationOptionsItem'
import {
   ConversationCreateBtnWrapper,
   ConversationOptionsWrapper,
} from './styles'
import AnalyticsService from '../../../../../services/analyticsService'
import { useAppDispatch, useAppSelector } from '../../../../../hooks'
import { closeModal } from '../../../../../store/slices/modalSlice'
import { InteractionEvents } from '../../../../../models/analitycs'
import { ConversationCreateBtn } from '../Step1/styles'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'
import { useForm } from 'react-hook-form'
import React from 'react'

const Step2 = () => {
   const options = useAppSelector(selectInterlocutorsOptions, shallowEqual)
   const selectedInterlocutorName = useAppSelector(
      getSelectedInterlocutorName,
      shallowEqual
   )

   const selectedInterlocutor = useAppSelector(
      getSelectedInterlocutor,
      shallowEqual
   )
   const dispatch = useAppDispatch()
   const {
      handleSubmit,
      formState: { isLoading },
   } = useForm()
   const isDisabled = !selectedInterlocutorName || isLoading
   const onSubmit = () => {
      if (selectedInterlocutorName) {
         dispatch(addConversation(selectedInterlocutor)).finally(() => {
            AnalyticsService.track(
               InteractionEvents.CTA_CONVERSATION_CREATED,
               {}
            )
            dispatch(closeModal())
         })
      }
   }

   return (
      <form onSubmit={handleSubmit(onSubmit)}>
         <ConversationOptionsWrapper>
            {options.map((item, i) => (
               <ConversationOptionsItem key={i} interlocutor={item} />
            ))}
         </ConversationOptionsWrapper>
         <ConversationCreateBtnWrapper>
            <ConversationCreateBtn type="submit" disabled={isDisabled}>
               <Typography variant="button">create</Typography>
            </ConversationCreateBtn>
         </ConversationCreateBtnWrapper>
      </form>
   )
}

export default Step2
