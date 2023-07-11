import {
   fetchConversations,
   getBackToList,
} from '../../store/slices/conversationSlice'
import CreateConversationBtn from './components/CreateConversationBtn'
import ConversationsList from './components/ConversationsList'
import React, { useCallback, useEffect, useRef } from 'react'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { IGlobalState } from '../../models/storeModels'
import SidebarHeader from './components/SidebarHeader'
import { CombinedState } from '@reduxjs/toolkit'
import { useMediaQuery } from '@mui/material'
import { SidebarProvider } from './context'
import { SidebarContainer } from './styles'
import { useHover } from 'usehooks-ts'
import { device } from '../../theme'

const Sidebar: React.FC = React.memo(() => {
   const backToList: boolean = useAppSelector(
      (state: CombinedState<IGlobalState>) => getBackToList(state)
   )
   const isSmallScreen = useMediaQuery(() => device.sm.max)
   const hidden = !backToList && isSmallScreen
   const hoverRef = useRef(null)
   const isHover = useHover(hoverRef)
   const dispatch = useAppDispatch()

   const memoizedFetchConversations = useCallback(() => {
      dispatch(fetchConversations())
   }, [dispatch, fetchConversations])

   useEffect(() => {
      memoizedFetchConversations()
   }, [dispatch, fetchConversations])

   return (
      <SidebarProvider>
         <SidebarContainer hidden={hidden} ref={hoverRef}>
            <SidebarHeader />
            <ConversationsList />
            <CreateConversationBtn isHover={isHover} />
         </SidebarContainer>
      </SidebarProvider>
   )
})

export default Sidebar
