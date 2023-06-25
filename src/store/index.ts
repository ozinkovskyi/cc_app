import {
   AnyAction,
   CombinedState,
   combineReducers,
   configureStore,
} from '@reduxjs/toolkit'
import dialogSlice from './slices/conversationSlice'
import { IGlobalState } from '../models/storeModels'
import modalSlice from './slices/modalSlice'

const reducers = combineReducers({
   modal: modalSlice,
   conversation: dialogSlice,
})

const rootReducer = (
   state: CombinedState<IGlobalState> | undefined,
   action: AnyAction
): CombinedState<IGlobalState> => {
   if (action.type === 'users/logout') {
      state = undefined
   }
   return reducers(state, action)
}

const store = configureStore({
   reducer: rootReducer,
   devTools: true,
})
export default store
