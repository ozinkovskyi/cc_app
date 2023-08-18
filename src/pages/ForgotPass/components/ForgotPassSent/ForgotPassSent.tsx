import { ROUTES } from '../../../../models/router/IRoute'
import { SubmitBtn } from '../../../SignUp/styles'
import { ForgotPassSentContainer } from './styles'
import { useNavigate } from 'react-router-dom'
import { Typography } from '@mui/material'
import React from 'react'

const ForgotPassSent = () => {
   const navigate = useNavigate()

   const handleClick = () => {
      navigate(ROUTES.HOME)
   }

   return (
      <ForgotPassSentContainer>
         <Typography variant="h1"> Instructions Sent</Typography>
         <Typography variant="body2">
            An email containing a link to set a new password has been sent to
            your email address. Besides checking your 'Inbox' folder, please
            also verify the 'Spam' folder of your email inbox. The email might
            have been directed there
         </Typography>
         <SubmitBtn onClick={handleClick}>Back home</SubmitBtn>
      </ForgotPassSentContainer>
   )
}

export default ForgotPassSent
