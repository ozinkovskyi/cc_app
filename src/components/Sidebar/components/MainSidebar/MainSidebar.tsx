import { getIsSettings } from '../../../../store/slices/settingsSlice'
import CreateConversationBtn from './components/CreateConversationBtn'
import ConversationsList from './components/ConversationsList'
import SidebarHeader from './components/SidebarHeader'
import { useAppSelector } from '../../../../hooks'
import { SidebarContainer } from './styles'
import { shallowEqual } from 'react-redux'
import { useSpring } from 'react-spring'
import { useHover } from 'usehooks-ts'
import React from 'react'

interface Props {
   hoverRef: React.RefObject<HTMLDivElement>
}
const MainSidebar: React.FC<Props> = ({ hoverRef }) => {
   const isSettings: boolean = useAppSelector(getIsSettings, shallowEqual)
   const isHover = useHover(hoverRef)

   const animation = useSpring({
      transform: isSettings ? 'translateX(-100%)' : 'translateX(0%)',
   })
   return (
      <SidebarContainer hidden={isSettings} style={animation}>
         <SidebarHeader />
         <ConversationsList />
         <CreateConversationBtn isHover={isHover} />
      </SidebarContainer>
   )
}

export default MainSidebar
