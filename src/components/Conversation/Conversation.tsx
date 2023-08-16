import { getBackToList } from '../../store/slices/conversationSlice'
import ConversationContent from './components/ConversationContent'
import ConversationHeader from './components/ConversationHeader'
import { IGlobalState } from '../../models/storeModels'
import { Theme, useMediaQuery } from '@mui/material'
import { CombinedState } from '@reduxjs/toolkit'
import { ConversationWrapper } from './styles'
import { useAppSelector } from '../../hooks'
import { shallowEqual } from 'react-redux'
import React from 'react'

const Conversation: React.FC = React.memo(() => {
   const backToList: boolean = useAppSelector(
      (state: CombinedState<IGlobalState>) => getBackToList(state),
      shallowEqual
   )
   const isSmallScreen = useMediaQuery((theme: Theme) =>
      theme.breakpoints.down('md')
   )
   const hidden = backToList && isSmallScreen

   return (
      <ConversationWrapper hidden={hidden}>
         <ConversationHeader />
         <ConversationContent />
      </ConversationWrapper>
   )
})

export default Conversation
