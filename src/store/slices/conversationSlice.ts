import { IConversationState } from '../../models/storeModels/IConveration'
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

const initialState: IConversationState = {
   list: [],
}

const conversationSlice = createSlice({
   name: 'conversation',
   initialState,
   reducers: {
      setNewChat: (state, action: PayloadAction<string>) => {
         const conversationId: string = action.payload
         const existingConversation = state.list.find(
            (item: any) => item.conversationId === conversationId
         )

         if (!existingConversation) {
            // state.list.push({
            //    conversationId,
            //    messages: [],
            // })
         }
      },
   },
})

export const { setNewChat } = conversationSlice.actions
export default conversationSlice.reducer
