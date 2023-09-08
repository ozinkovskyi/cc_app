import {
   AnyAction,
   CombinedState,
   combineReducers,
   configureStore,
} from '@reduxjs/toolkit'
import conversationSlice from './slices/conversationSlice'
import { IGlobalState } from '../models/storeModels'
import settingsSlice from './slices/settingsSlice'
import messageSlice from './slices/messageSlice'
import searchSlice from './slices/searchSlice'
import modalSlice from './slices/modalSlice'
import userSlice from './slices/userSlice'

const reducers = combineReducers({
   modal: modalSlice,
   conversation: conversationSlice,
   message: messageSlice,
   user: userSlice,
   search: searchSlice,
   settings: settingsSlice,
})

const rootReducer = (
   state: CombinedState<IGlobalState> | undefined,
   action: AnyAction
): CombinedState<IGlobalState> => {
   if (action.type === 'user/logout') {
      state = undefined
   }
   return reducers(state, action)
}

const store = configureStore({
   reducer: rootReducer,
   devTools: true,
})

export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>
export default store
