import { ScrollSidebarContainer, SidebarContainer } from './styles'
import useScrollable from '../../../hooks/useScrollable'
import SidebarHeader from './component/SidebarHeader'
import { useSpring } from 'react-spring'
import React, { useRef } from 'react'

interface Props {
   isShow: boolean
   child: any
   title: string
   callback: () => void
   hidden: boolean
}

const Sidebar: React.FC<Props> = ({
   isShow,
   child,
   title,
   callback,
   hidden,
}) => {
   const containerRef = useRef<HTMLElement>(null)
   const canScroll = useScrollable(containerRef)
   const animation = useSpring({
      transform: isShow ? 'translateX(0%)' : 'translateX(100%)',
   })
   return (
      <SidebarContainer hidden={hidden} style={animation}>
         <SidebarHeader title={title} onClick={callback} />
         <ScrollSidebarContainer canScroll={canScroll} ref={containerRef}>
            {child}
         </ScrollSidebarContainer>
      </SidebarContainer>
   )
}

export default Sidebar
