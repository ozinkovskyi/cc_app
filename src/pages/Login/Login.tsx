import { loginUser } from '../../store/slices/userSlice'
import { Box, Button, TextField } from '@mui/material'
import { ROUTES } from '../../models/router/IRoute'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from '../../hooks'
import React, { useState } from 'react'
import { styled } from '@mui/system'

const LoginFormContainer = styled(Box)`
   display: flex;
   flex-direction: column;
   align-items: center;
   gap: 16px;
   width: 100%;
   padding: 16px;
   border: 1px solid #ccc;
`

const Login = () => {
   const [email, setEmail] = useState('')
   const [password, setPassword] = useState('')
   const dispatch = useAppDispatch()
   const navigate = useNavigate()

   const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setEmail(e.target.value)
   }

   const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setPassword(e.target.value)
   }

   const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault()
      try {
         await dispatch(loginUser({ email, password })).unwrap()
         navigate(ROUTES.HOME)
      } catch (e) {
         console.log(e)
      }
   }

   return (
      <LoginFormContainer>
         <h2>Login</h2>
         <form onSubmit={handleSubmit}>
            <TextField
               label="Email"
               variant="outlined"
               value={email}
               onChange={handleEmailChange}
            />
            <TextField
               label="Password"
               variant="outlined"
               type="password"
               value={password}
               onChange={handlePasswordChange}
            />
            <Button type="submit" variant="contained" color="primary">
               Login
            </Button>
         </form>
      </LoginFormContainer>
   )
}

export default Login
