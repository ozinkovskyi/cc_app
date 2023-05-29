import { Box, Typography } from '@mui/material'
import { styled } from '@mui/system'
import React from 'react'
import 'normalize.css'

const AppContainer = styled(Box)`
   background-color: #f0f0f0;
   padding: 20px;
   text-align: center;
`

const Heading = styled(Typography)`
   font-size: 24px;
   color: #333;
`

const App: React.FC = () => {
   return (
      <AppContainer>
         <Heading>CC v1</Heading>
      </AppContainer>
   )
}

export default App
