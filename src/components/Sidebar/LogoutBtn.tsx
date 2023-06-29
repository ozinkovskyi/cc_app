import { logoutUser } from '../../store/slices/userSlice'
import { ROUTES } from '../../models/router/IRoute'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from '../../hooks'
import { Button } from '@mui/material'
import React from 'react'

const LogoutBtn: React.FC = () => {
   const dispatch = useAppDispatch()

   const handleLogout = async (e: React.FormEvent) => {
      e.preventDefault()
      try {
         await dispatch(logoutUser()).unwrap()
         window.location.reload()
      } catch (e) {
         console.error(e)
      }
   }

   return (
      <Button variant="contained" color="secondary" onClick={handleLogout}>
         Logout
      </Button>
   )
}

export default LogoutBtn
