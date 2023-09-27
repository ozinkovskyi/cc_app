import { PrivacyContainer, ScrollPrivacyContainer } from './styles'
import { getIsPrivacy } from '../../store/slices/settingsSlice'
import PrivacyHeader from './components/PrivacyHeader'
import useScrollable from '../../hooks/useScrollable'
import PrivacyList from './components/PrivacyList'
import { useAppSelector } from '../../hooks'
import { shallowEqual } from 'react-redux'
import { useSpring } from 'react-spring'
import React, { useRef } from 'react'

const Privacy: React.FC = React.memo(() => {
   const isPrivacy: boolean = useAppSelector(getIsPrivacy, shallowEqual)
   const containerRef = useRef<HTMLElement>(null)
   const canScroll = useScrollable(containerRef)
   const animation = useSpring({
      transform: isPrivacy ? 'translateX(0%)' : 'translateX(100%)',
   })

   return (
      <PrivacyContainer hidden={!isPrivacy} style={animation}>
         <PrivacyHeader />
         <ScrollPrivacyContainer canScroll={canScroll} ref={containerRef}>
            <PrivacyList />
         </ScrollPrivacyContainer>
      </PrivacyContainer>
   )
})

export default Privacy
