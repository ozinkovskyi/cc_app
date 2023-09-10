import {
   fetchConversations,
   getBackToList,
} from '../../store/slices/conversationSlice'
import React, { useCallback, useEffect, useRef } from 'react'
import { useAppDispatch, useAppSelector } from '../../hooks'
import MainSidebar from './components/MainSidebar'
import { useMediaQuery } from '@mui/material'
import { shallowEqual } from 'react-redux'
import { SidebarWrapper } from './styles'
import { device } from '../../theme'
const Settings = React.lazy(() => import('../Settings'))

const Sidebar: React.FC = React.memo(() => {
   const backToList: boolean = useAppSelector(getBackToList, shallowEqual)
   const isSmallScreen = useMediaQuery(() => device.sm.max)
   const hidden = !backToList && isSmallScreen
   const hoverRef = useRef<HTMLDivElement>(null)
   const dispatch = useAppDispatch()

   const memoizedFetchConversations = useCallback(() => {
      dispatch(fetchConversations())
   }, [dispatch, fetchConversations])

   useEffect(() => {
      memoizedFetchConversations()
   }, [dispatch, fetchConversations])

   return (
      <SidebarWrapper hidden={hidden} ref={hoverRef}>
         <MainSidebar hoverRef={hoverRef} />
         <Settings />
      </SidebarWrapper>
   )
})

export default Sidebar
