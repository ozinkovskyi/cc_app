import { Box, Button } from '@mui/material'
import { styled } from '@mui/system'
import React from 'react'

const SignUpContainer = styled(Box)`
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
   border: 1px solid ${({ theme }) => theme.palette.lime.black};
   margin: 0 5px;
`

const LoginBtn = styled(SignUpBtn)``

const SignUp: React.FC = () => {
   return (
      <SignUpContainer>
         <LoginBtn>login</LoginBtn>
         <SignUpBtn>sign up</SignUpBtn>
      </SignUpContainer>
   )
}

export default SignUp
