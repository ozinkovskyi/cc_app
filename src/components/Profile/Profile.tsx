import { ProfileContainer, ScrollProfileContainer } from './styles'
import { getIsProfile } from '../../store/slices/settingsSlice'
import useScrollable from '../../hooks/useScrollable'
import { useAppSelector } from '../../hooks'
import ProfileHeader from './ProfileHeader'
import { shallowEqual } from 'react-redux'
import { useSpring } from 'react-spring'
import ProfileForm from './ProfileForm'
import React, { useRef } from 'react'

const Profile: React.FC = React.memo(() => {
   const isProfile: boolean = useAppSelector(getIsProfile, shallowEqual)
   const containerRef = useRef<HTMLElement>(null)
   const canScroll = useScrollable(containerRef)
   const animation = useSpring({
      transform: isProfile ? 'translateX(0%)' : 'translateX(100%)',
   })
   return (
      <ProfileContainer hidden={!isProfile} style={animation}>
         <ProfileHeader />
         <ScrollProfileContainer canScroll={canScroll} ref={containerRef}>
            <ProfileForm />
         </ScrollProfileContainer>
      </ProfileContainer>
   )
})

export default Profile
