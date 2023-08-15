import { StyledEngineProvider, ThemeProvider } from '@mui/material/styles'
import GlobalModal from './components/Modals'
import Analytics from './utils/analytics'
import { Provider } from 'react-redux'
import { styled } from '@mui/system'
import { Box } from '@mui/material'
import AppRouter from './router'
import store from './store'
import theme from './theme'
import React from 'react'
import 'normalize.css'

const AppContainer = styled(Box)`
   background-color: ${({ theme }) => theme.palette.black.secondary};
   box-sizing: border-box;
   display: flex;
   flex-direction: row;
   height: 100vh;
   width: 100%;
`

const App: React.FC = () => {
   return (
      <React.StrictMode>
         <Provider store={store}>
            <StyledEngineProvider injectFirst>
               <ThemeProvider theme={theme}>
                  <AppContainer>
                     <Analytics />
                     <AppRouter />
                     <GlobalModal />
                  </AppContainer>
               </ThemeProvider>
            </StyledEngineProvider>
         </Provider>
      </React.StrictMode>
   )
}

export default App
