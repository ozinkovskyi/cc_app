import {
   fetchConversations,
   getBackToList,
} from '../../store/slices/conversationSlice'
import CreateConversationBtn from './components/CreateConversationBtn'
import { getIsSettings } from '../../store/slices/settingsSlice'
import ConversationsList from './components/ConversationsList'
import React, { useCallback, useEffect, useRef } from 'react'
import { useAppDispatch, useAppSelector } from '../../hooks'
import { SidebarWrapper, SidebarContainer } from './styles'
import SidebarHeader from './components/SidebarHeader'
import { useMediaQuery } from '@mui/material'
import { shallowEqual } from 'react-redux'
import { useSpring } from 'react-spring'
import { useHover } from 'usehooks-ts'
import { device } from '../../theme'
import Settings from '../Settings'

const Sidebar: React.FC = React.memo(() => {
   const isSettings: boolean = useAppSelector(getIsSettings, shallowEqual)
   const backToList: boolean = useAppSelector(getBackToList, shallowEqual)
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

   const animation = useSpring({
      transform: isSettings ? 'translateX(-100%)' : 'translateX(0%)',
   })

   return (
      <SidebarWrapper hidden={hidden} ref={hoverRef}>
         <SidebarContainer hidden={isSettings} style={animation}>
            <SidebarHeader />
            <ConversationsList />
            <CreateConversationBtn isHover={isHover} />
         </SidebarContainer>
         <Settings />
      </SidebarWrapper>
   )
})

export default Sidebar
