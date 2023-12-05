import { registerUser } from '../../../../../../store/slices/userSlice'
import { useAppDispatch } from '../../../../../../hooks'
import { DemoBtnContainer } from './styles'
import { Typography } from '@mui/material'
import { v4 as uuidv4 } from 'uuid'
import { debounce } from 'lodash'
import React from 'react'

const DemoBtn = () => {
   const dispatch = useAppDispatch()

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
      <DemoBtnContainer onClick={handleClick}>
         <Typography variant="body1">Try Demo</Typography>
      </DemoBtnContainer>
   )
}

export default DemoBtn
