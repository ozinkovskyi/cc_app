import { getIsProfile } from '../../../../store/slices/settingsSlice'
import { ProfileContainer, ScrollProfileContainer } from './styles'
import ProfileAvatarForm from './components/ProfileAvatarForm'
import useScrollable from '../../../../hooks/useScrollable'
import ProfileHeader from './components/ProfileHeader'
import ProfileForm from './components/ProfileForm'
import { useAppSelector } from '../../../../hooks'
import { shallowEqual } from 'react-redux'
import { useSpring } from 'react-spring'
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
            <ProfileAvatarForm />
            <ProfileForm />
         </ScrollProfileContainer>
      </ProfileContainer>
   )
})

export default Profile
