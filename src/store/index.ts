import {
   AnyAction,
   CombinedState,
   combineReducers,
   configureStore,
} from '@reduxjs/toolkit'
import dialogSlice, { DialogState } from './slices/dialogSlice'

const reducers = combineReducers({
   dialog: dialogSlice,
})

export interface IGlobalState {
   dialog: DialogState
}

const rootReducer = (
   state: CombinedState<IGlobalState> | undefined, // Update the type annotation
   action: AnyAction
) => {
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
