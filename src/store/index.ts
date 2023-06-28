import {
   AnyAction,
   CombinedState,
   combineReducers,
   configureStore,
} from '@reduxjs/toolkit'
import conversationSlice from './slices/conversationSlice'
import { IGlobalState } from '../models/storeModels'
import messageSlice from './slices/messageSlice'
import modalSlice from './slices/modalSlice'
const reducers = combineReducers({
   modal: modalSlice,
   conversation: conversationSlice,
   message: messageSlice,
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
