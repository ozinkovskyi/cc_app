import { LanguageContainer, ScrollLanguageContainer } from './styles'
import { getIsLanguage } from '../../store/slices/settingsSlice'
import LanguageHeader from './components/LanguageHeader'
import useScrollable from '../../hooks/useScrollable'
import LanguageList from './components/LanguageList'
import { useAppSelector } from '../../hooks'
import { shallowEqual } from 'react-redux'
import { useSpring } from 'react-spring'
import React, { useRef } from 'react'

const Language: React.FC = React.memo(() => {
   const isLanguage: boolean = useAppSelector(getIsLanguage, shallowEqual)
   const containerRef = useRef<HTMLElement>(null)
   const canScroll = useScrollable(containerRef)
   const animation = useSpring({
      transform: isLanguage ? 'translateX(0%)' : 'translateX(100%)',
   })

   return (
      <LanguageContainer hidden={!isLanguage} style={animation}>
         <LanguageHeader />
         <ScrollLanguageContainer canScroll={canScroll} ref={containerRef}>
            <LanguageList />
         </ScrollLanguageContainer>
      </LanguageContainer>
   )
})

export default Language
