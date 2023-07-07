import {
   fetchConversations,
   getBackToList,
} from '../../store/slices/conversationSlice'
import CreateConversationBtn from './components/CreateConversationBtn'
import ConversationsList from './components/ConversationsList'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { IGlobalState } from '../../models/storeModels'
import SidebarHeader from './components/SidebarHeader'
import React, { useCallback, useEffect } from 'react'
import { CombinedState } from '@reduxjs/toolkit'
import { useMediaQuery } from '@mui/material'
import { SidebarContainer } from './styles'
import { device } from '../../theme'

const Sidebar: React.FC = React.memo(() => {
   const backToList: boolean = useAppSelector(
      (state: CombinedState<IGlobalState>) => getBackToList(state)
   )
   const isSmallScreen = useMediaQuery(() => device.sm.max)
   const hidden = !backToList && isSmallScreen
   const dispatch = useAppDispatch()

   const memoizedFetchConversations = useCallback(() => {
      dispatch(fetchConversations())
   }, [])

   useEffect(() => {
      memoizedFetchConversations()
   }, [])

   return (
      <SidebarContainer hidden={hidden}>
         <SidebarHeader />
         <ConversationsList />
         <CreateConversationBtn />
      </SidebarContainer>
   )
})

export default Sidebar
