import React, { useEffect, useState, useCallback } from 'react'
import { activateAccount } from '../../services/api/userApi'
import { useParams } from 'react-router-dom'
import { ActivateContainer } from './styles'
import { Typography } from '@mui/material'
import debounce from 'lodash.debounce'

const Activate = () => {
   const { link } = useParams()
   const [message, setMessage] = useState('Activation...')

   const debouncedActivateAccount = useCallback(
      debounce((link) => {
         activateAccount(link)
            .then((res) => {
               setMessage(res?.data?.message)
            })
            .catch((e) => {
               setMessage(e?.response?.data?.message || 'An error occurred')
            })
      }, 300),
      []
   )

   useEffect(() => {
      if (link) {
         debouncedActivateAccount(link)
      }
   }, [link, debouncedActivateAccount])

   return (
      <ActivateContainer>
         <Typography variant={'h3'}>ACTIVATE PAGE</Typography>
         <Typography variant={'body1'}>{message}</Typography>
      </ActivateContainer>
   )
}

export default Activate
