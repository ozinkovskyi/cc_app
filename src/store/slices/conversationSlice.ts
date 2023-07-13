import {
   ConversationLoadingStatus,
   FAILED,
   IConversation,
   IConversationState,
   IDLE,
   LOADING,
   SUCCEEDED,
} from '../../models/storeModels/IConveration'
import {
   createConversation,
   deleteConversation,
   getAllConversations,
} from '../../services/api/conversationApi'
import {
   createAsyncThunk,
   createSelector,
   createSlice,
   PayloadAction,
} from '@reduxjs/toolkit'
import { IGlobalState } from '../../models/storeModels'

const initialState: IConversationState & ConversationLoadingStatus = {
   list: [],
   fetchStatus: IDLE,
   addStatus: IDLE,
   deleteStatus: IDLE,
   error: null,
   selectedConversation: {
      id: '',
      user_id: '',
      interlocutor: { name: '', img: '' },
      createdAt: '',
      updatedAt: '',
      latestMessage: {
         id: '',
         text: '',
         createdAt: '',
         updatedAt: '',
         role: 'system',
      },
   },
   prevConversationId: '',
   backToList: false,
}

export const fetchConversations = createAsyncThunk(
   'conversation/fetchConversations',
   async () => {
      const response = await getAllConversations()
      return response.data
   }
)

export const addConversation = createAsyncThunk(
   'conversation/addConversation',
   async (interlocutor: string, { rejectWithValue }) => {
      try {
         const response = await createConversation(interlocutor)
         return response.data
      } catch (e) {
         if (e instanceof Error) {
            return rejectWithValue(e.message)
         }
         return rejectWithValue('An unknown error occurred')
      }
   }
)

export const removeConversation = createAsyncThunk(
   'conversation/removeConversation',
   async (conversationId: string) => {
      const response = await deleteConversation(conversationId)
      return response.data
   }
)

const conversationSlice = createSlice({
   name: 'conversation',
   initialState,
   reducers: {
      selectConversation: (state, action: PayloadAction<IConversation>) => {
         state.selectedConversation = action.payload
      },
      moveBackToList: (state, action: PayloadAction<boolean>) => {
         state.backToList = action.payload
      },
      setPrevConversationId: (state, action: PayloadAction<string>) => {
         state.prevConversationId = action.payload
      },
   },
   extraReducers: (builder) => {
      builder
         .addCase(fetchConversations.pending, (state) => {
            state.fetchStatus = LOADING
         })
         .addCase(
            fetchConversations.fulfilled,
            (state, action: PayloadAction<any>) => {
               state.fetchStatus = SUCCEEDED
               state.list = action.payload
            }
         )
         .addCase(
            fetchConversations.rejected,
            (state, action: PayloadAction<any>) => {
               state.fetchStatus = FAILED
               state.error = action.payload
            }
         )

         .addCase(addConversation.pending, (state) => {
            state.addStatus = LOADING
         })
         .addCase(
            addConversation.fulfilled,
            (state, action: PayloadAction<any>) => {
               state.addStatus = SUCCEEDED
               state.list.push(action.payload)
            }
         )
         .addCase(
            addConversation.rejected,
            (state, action: PayloadAction<any>) => {
               state.addStatus = FAILED
               state.error = action.payload
            }
         )
         .addCase(removeConversation.pending, (state) => {
            state.deleteStatus = LOADING
         })
         .addCase(
            removeConversation.fulfilled,
            (state, action: PayloadAction<any>) => {
               state.deleteStatus = SUCCEEDED
               const index = state.list.findIndex(
                  (item) => item.id === action.payload
               )
               if (index !== -1) {
                  state.list.splice(index, 1)
               }
            }
         )
         .addCase(
            removeConversation.rejected,
            (state, action: PayloadAction<any>) => {
               state.deleteStatus = FAILED
               state.error = action.payload
            }
         )
   },
})
export const { selectConversation, moveBackToList, setPrevConversationId } =
   conversationSlice.actions
export const selectedConversation = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.conversation.selectedConversation
)
export const selectedConversationId = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.conversation.selectedConversation.id
)

export const getPrevConversationId = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.conversation.prevConversationId
)

export const getBackToList = createSelector(
   (state: IGlobalState) => state,
   (state: IGlobalState) => state.conversation.backToList
)
export default conversationSlice.reducer
