import {
   addConversation,
   getSelectedInterlocutor,
   getSelectedInterlocutorName,
   moveBackToList,
   selectConversation,
   selectInterlocutorsOptions,
} from '../../../../../store/slices/conversationSlice'
import {
   ConversationCreateBtnWrapper,
   ConversationErrorWrapper,
   ConversationFooterContainer,
   ConversationLinkContainer,
   ConversationOptionsTitle,
   ConversationOptionsWrapper,
} from './styles'
import ConversationOptionsItem from './components/ConversationOptionsItem/ConversationOptionsItem'
import { IConversation } from '../../../../../models/storeModels/IConveration'
import AnalyticsService from '../../../../../services/analyticsService'
import { useAppDispatch, useAppSelector } from '../../../../../hooks'
import { closeModal } from '../../../../../store/slices/modalSlice'
import { InteractionEvents } from '../../../../../models/analitycs'
import { ConversationCreateBtn } from '../Step1/styles'
import { truncateStr } from '../../../../../utils'
import { useTranslation } from 'react-i18next'
import { Typography } from '@mui/material'
import { shallowEqual } from 'react-redux'
import { useForm } from 'react-hook-form'
import React from 'react'
import { getInterlocutorResponse } from '../../../../../store/slices/messageSlice'

interface Props {
   callback: React.Dispatch<React.SetStateAction<number>>

   error: string | null
   setError: React.Dispatch<React.SetStateAction<string | null>>
}

const Step2: React.FC<Props> = ({ callback, error, setError }: Props) => {
   const userLanguage = localStorage.getItem('i18nextLng');
   const options = useAppSelector(selectInterlocutorsOptions, shallowEqual)
   const truncatedOptions = options.map(({ description, ...rest }) => ({
      description: truncateStr(description, 120),
      ...rest,
   }))
   const selectedInterlocutorName = useAppSelector(
      getSelectedInterlocutorName,
      shallowEqual
   )

   const selectedInterlocutor = useAppSelector(
      getSelectedInterlocutor,
      shallowEqual
   )
   const { t } = useTranslation()
   const dispatch = useAppDispatch()
   const {
      handleSubmit,
      formState: { isLoading },
   } = useForm()
   const isDisabled = !selectedInterlocutorName || isLoading

   const onSubmit = () => {
      if (selectedInterlocutorName) {
         dispatch(addConversation(selectedInterlocutor))
            .then((res: any) => {
               if (res?.error) {
                  setError(res.payload)
               } else {
                  dispatch(closeModal())
                  return res.payload
               }
            })
            .then((conversation: IConversation) => {
               dispatch(selectConversation(conversation))
               dispatch(moveBackToList(false))
               const initMessage = `Use ${userLanguage} language for answer. Introduce yourself in an interesting and personalized way, just as this renowned individual would. Capture their unique style and character. Please put in your best effort to provide the most engaging and authentic opening possible.`
               return dispatch(
                  getInterlocutorResponse({
                     conversationId: conversation.id,
                     text: initMessage,
                  })
               )
            })
            .finally(() => {
               AnalyticsService.track(
                  InteractionEvents.CTA_CONVERSATION_CREATED,
                  {}
               )
            })
      }
   }

   return (
      <form onSubmit={handleSubmit(onSubmit)}>
         <ConversationOptionsTitle variant={'body1'}>
            {options.length}{' '}
            {options.length === 1 ? 'match found' : 'matches found'}
         </ConversationOptionsTitle>
         <ConversationOptionsWrapper>
            {truncatedOptions.map((item, i) => (
               <ConversationOptionsItem key={i} interlocutor={item} />
            ))}
         </ConversationOptionsWrapper>
         <ConversationFooterContainer>
            <ConversationErrorWrapper error={!!error}>
               <Typography variant="body1">{error}</Typography>
            </ConversationErrorWrapper>
         </ConversationFooterContainer>
         <ConversationCreateBtnWrapper>
            <ConversationLinkContainer onClick={() => callback(1)}>
               <Typography variant="body1">
                  {t('modals.create_interlocutor.back_label_link')}
               </Typography>
            </ConversationLinkContainer>
            <ConversationCreateBtn type="submit" disabled={isDisabled}>
               <Typography variant="button">{t('common.create')}</Typography>
            </ConversationCreateBtn>
         </ConversationCreateBtnWrapper>
      </form>
   )
}

export default Step2
