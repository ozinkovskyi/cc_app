import { IGlobalState } from '../../models/storeModels'
import { CombinedState } from '@reduxjs/toolkit'
import { useSelector } from 'react-redux'
import React, { useState } from 'react'

const HomeContext = React.createContext({})

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
function HomeProvider({ children }) {
   const [currentChat, setCurrentChat] = useState('')
   const list = useSelector(
      (state: CombinedState<IGlobalState>) => state.dialog.list
   )

   return (
      <HomeContext.Provider
         value={{
            currentChat,
            setCurrentChat,
            list,
         }}
      >
         {children}
      </HomeContext.Provider>
   )
}

export { HomeContext, HomeProvider }
