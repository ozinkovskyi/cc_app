import {
   registerUser,
   selectLoading,
} from '../../../../../../store/slices/userSlice'
import { CircularProgress } from '../../../../../../components/common/Buttons'
import { useAppDispatch, useAppSelector } from '../../../../../../hooks'
import { DemoBtnContainer, DemoBtnWrapper } from './styles'
import { Typography } from '@mui/material'

import { shallowEqual } from 'react-redux'
import { v4 as uuidv4 } from 'uuid'
import { debounce } from 'lodash'
import React from 'react'

const DemoBtn = () => {
   const dispatch = useAppDispatch()
   const loading = useAppSelector(selectLoading, shallowEqual)

   const handleClick = debounce(async () => {
      const id = uuidv4().replace(/-/g, '')
      const email = `demo.${id}@example.com`
      const password = `Demo.pswrd!`

      try {
         await dispatch(registerUser({ email, password }))
      } catch (error) {
         console.error('Error registering demo user:', error)
      }
   }, 3000)

   return (
      <DemoBtnWrapper>
         <DemoBtnContainer onClick={handleClick}>
            {loading ? (
               <CircularProgress size={24} />
            ) : (
               <Typography variant="body1">Start Free Trial</Typography>
            )}
         </DemoBtnContainer>
      </DemoBtnWrapper>
   )
}

export default DemoBtn
