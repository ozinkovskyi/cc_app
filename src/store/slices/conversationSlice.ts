import {
   createConversation,
   deleteConversation,
   getAllConversations,
} from '../../services/api/conversationApi'
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { IConversationState } from '../../models/storeModels/IConveration'

const [IDLE, LOADING, SUCCEEDED, FAILED] = [
   'idle',
   'loading',
   'succeeded',
   'failed',
] as const

type LoadingStatus =
   | typeof IDLE
   | typeof LOADING
   | typeof SUCCEEDED
   | typeof FAILED

interface ConversationLoadingStatus {
   fetchStatus: LoadingStatus
   addStatus: LoadingStatus
   deleteStatus: LoadingStatus
   error: string | null
}

const initialState: IConversationState & ConversationLoadingStatus = {
   list: [],
   fetchStatus: IDLE,
   addStatus: IDLE,
   deleteStatus: IDLE,
   error: null,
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
   async ({
      userId,
      interlocutor,
   }: {
      userId: number
      interlocutor: string
   }) => {
      const response = await createConversation(userId, interlocutor)
      return response.data
   }
)

export const removeConversation = createAsyncThunk(
   'conversation/removeConversation',
   async (conversationId: number) => {
      const response = await deleteConversation(conversationId)
      return response.data
   }
)

const conversationSlice = createSlice({
   name: 'conversation',
   initialState,
   reducers: {},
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

export default conversationSlice.reducer
