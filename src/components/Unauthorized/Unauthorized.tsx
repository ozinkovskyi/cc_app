import { openModal } from '../../store/slices/modalSlice'
import { Box, Button } from '@mui/material'
import { useDispatch } from 'react-redux'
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
   border: 1px solid ${({ theme }) => theme.palette.lime.black};
   margin: 0 5px;
`

const LoginBtn = styled(SignUpBtn)``

const Unauthorized: React.FC = () => {
   const dispatch = useDispatch()
   const params = {
      email: 'vladislav.ozinkovskyi@gmail.com',
      password: 'a312a312',
   }

   const handleClick = () => {
      // login(params.email, params.password)

      dispatch(
         openModal({
            type: 'LOGIN',
            open: true,
            modalBody: {
               children: 'HELLO',
               title: 'LOGIN FORM',
            },
         })
      )
   }

   return (
      <UnauthorizedContainer>
         <LoginBtn onClick={handleClick}>login</LoginBtn>
         <SignUpBtn>sign up</SignUpBtn>
      </UnauthorizedContainer>
   )
}

export default Unauthorized
