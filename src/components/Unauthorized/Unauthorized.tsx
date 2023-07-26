import { Box, Button, Typography } from '@mui/material'
import { ROUTES } from '../../models/router/IRoute'
import { useNavigate } from 'react-router-dom'
import { styled } from '@mui/system'
import React from 'react'

const UnauthorizedContainer = styled(Box)`
   background-color: ${({ theme }) => theme.palette.gray.primary};
   box-sizing: border-box;
   display: flex;
   align-items: center;
   justify-content: center;
   height: 100vh;
   width: 100%;
`

const SignUpBtn = styled(Button)`
   width: 250px;
   height: 60px;
   border: 1px solid ${({ theme }) => theme.palette.black.primary};
   margin: 0 5px;
`

const LoginBtn = styled(SignUpBtn)``

const Unauthorized: React.FC = () => {
   const navigate = useNavigate()

   const handleLoginClick = () => {
      navigate(ROUTES.LOGIN)
   }

   const handleSignUpClick = () => {
      navigate(ROUTES.SIGNUP)
   }

   return (
      <UnauthorizedContainer>
         <Typography variant={'h3'}>TEST2222!!!!!!!!</Typography>
         <LoginBtn onClick={handleLoginClick}>login</LoginBtn>
         <SignUpBtn onClick={handleSignUpClick}>sign up</SignUpBtn>
      </UnauthorizedContainer>
   )
}

export default Unauthorized
